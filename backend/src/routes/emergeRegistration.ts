import { Router, Request, Response } from 'express';
import EmergeRegistration from '../models/EmergeRegistration';
import { supabaseAdmin } from '../config/supabaseAdmin';
import { verifyToken, AuthRequest } from '../middleware/verifyToken';
import { requireRole } from '../middleware/requireRole';

const router = Router();

interface UnifiedRegistrationRow {
  source_table: 'registrations' | 'emerge_registrations';
  registration_type: 'individual' | 'team';
  source_id: string;
  registration_id: string | null;
  emerge_registration_id: number | null;
  user_id: string | null;
  team_name: string | null;
  full_name: string;
  email: string;
  phone: string;
  college_name: string | null;
  roll_number: string | null;
  branch: string;
  year_of_study: string;
  selected_track: string | null;
  member_2_name: string | null;
  member_3_name: string | null;
  member_4_name: string | null;
  payment_amount: number | null;
  transaction_id: string;
  payment_proof: string | null;
  payment_status: string | null;
  attendance_status: string | null;
  checkin_token: string | null;
  verified_at: string | null;
  checked_in_at: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * GET /api/emerge-registrations
 * Protected for ecell_member — returns unified_registrations from Supabase
 * with short-lived signed URLs for private payment-proofs screenshots.
 */
router.get(
  '/',
  verifyToken,
  requireRole('ecell_member'),
  async (_req: AuthRequest, res: Response): Promise<void> => {
    if (!supabaseAdmin) {
      res.status(503).json({ error: 'Supabase admin client is not configured on backend.' });
      return;
    }

    try {
      const [{ data: legacyData, error: legacyError }, { data: emerge2027Data, error: emerge2027Error }] =
        await Promise.all([
          supabaseAdmin
            .from('unified_registrations')
            .select('*')
            .order('created_at', { ascending: false }),
          supabaseAdmin
            .from('emerge_2027_registrations')
            .select('*')
            .order('created_at', { ascending: false }),
        ]);

      if (legacyError && emerge2027Error) {
        console.error('Error fetching registrations:', legacyError, emerge2027Error);
        res.status(500).json({ error: 'Failed to load registrations from Supabase.' });
        return;
      }

      const emerge2027Rows: UnifiedRegistrationRow[] = ((emerge2027Data ?? []) as Array<{
        id: string;
        user_id: string | null;
        created_at: string;
        participant_name: string;
        participant_email: string;
        participant_phone: string;
        college_name: string | null;
        academic_year: string | null;
        branch: string | null;
        utr_number: string;
        screenshot_url: string;
        registration_fee: number;
        payment_status: string;
      }>).map((r) => ({
        source_table: 'registrations',
        registration_type: 'individual',
        source_id: r.id,
        registration_id: r.id,
        emerge_registration_id: null,
        user_id: r.user_id,
        team_name: null,
        full_name: r.participant_name,
        email: r.participant_email,
        phone: r.participant_phone,
        college_name: r.college_name,
        roll_number: null,
        branch: r.branch ?? '',
        year_of_study: r.academic_year ?? '',
        selected_track: "EMERGE'27 (Single Track)",
        member_2_name: null,
        member_3_name: null,
        member_4_name: null,
        payment_amount: r.registration_fee,
        transaction_id: r.utr_number,
        payment_proof: r.screenshot_url,
        payment_status: r.payment_status,
        attendance_status: null,
        checkin_token: null,
        verified_at: null,
        checked_in_at: null,
        created_at: r.created_at,
        updated_at: r.created_at,
      }));

      const rows = [...emerge2027Rows, ...((legacyData ?? []) as UnifiedRegistrationRow[])];
      const privatePaths = Array.from(
        new Set(
          rows
            .filter(
              (r) =>
                r.source_table === 'registrations' &&
                r.payment_proof &&
                r.payment_proof !== 'not_provided' &&
                !r.payment_proof.startsWith('http'),
            )
            .map((r) => r.payment_proof as string),
        ),
      );

      const signedUrlMap = new Map<string, string>();
      if (privatePaths.length > 0) {
        const { data: signedData, error: signedError } = await supabaseAdmin.storage
          .from('payment-proofs')
          .createSignedUrls(privatePaths, 3600);

        if (signedError) {
          console.warn('Failed to create signed URLs for payment-proofs:', signedError);
        } else if (signedData) {
          for (const item of signedData) {
            if (item.path && item.signedUrl) {
              signedUrlMap.set(item.path, item.signedUrl);
            }
          }
        }
      }

      const registrations = rows.map((row) => {
        let screenshotSignedUrl: string | null = null;
        if (row.payment_proof && row.payment_proof !== 'not_provided') {
          if (row.payment_proof.startsWith('http')) {
            screenshotSignedUrl = row.payment_proof;
          } else {
            screenshotSignedUrl = signedUrlMap.get(row.payment_proof) ?? null;
          }
        }
        return {
          ...row,
          screenshot_signed_url: screenshotSignedUrl,
        };
      });

      res.json({ registrations });
    } catch (err) {
      console.error('Unexpected error fetching EMERGE registrations:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
);

router.post('/', async (req: Request, res: Response) => {
  try {
    const {
      fullName,
      email,
      phone,
      college,
      rollNumber,
      yearOfStudy,
      branch,
      selectedTrack,
      transactionId,
      passId,
    } = req.body;

    if (
      !fullName ||
      !email ||
      !phone ||
      !college ||
      !yearOfStudy ||
      !branch ||
      !selectedTrack ||
      !transactionId ||
      !passId
    ) {
      return res.status(400).json({ error: 'Please fill in all required registration fields.' });
    }

    const registration = new EmergeRegistration({
      fullName,
      email,
      phone,
      college,
      rollNumber: rollNumber || '',
      yearOfStudy,
      branch,
      selectedTrack,
      transactionId,
      passId,
    });

    await registration.save();
    console.log(`✨ New EMERGE registration saved to MongoDB: ${registration._id}`);

    res.status(201).json({
      message: 'Registration confirmed for EMERGE',
      data: registration,
    });
  } catch (error) {
    console.error('Error submitting EMERGE registration:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
