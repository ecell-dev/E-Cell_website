import { Response, NextFunction } from 'express';
import { adminDb } from '../config/firebaseAdmin';
import { AuthRequest } from './verifyToken';

export type UserRole = 'student' | 'ecell_member';

const ALLOWED_ECELL_EMAILS = new Set([
  '24211a7228@bvrit.ac.in',
  'president@ecell.com',
  'tech@ecell.com',
  'admin@ecell.com',
  '22211a04j1@bvrit.ac.in',
  '23211a66j6@bvrit.ac.in',
]);

/**
 * requireRole
 * Factory that returns a middleware enforcing a specific role.
 * Must be used AFTER verifyToken (needs req.user.uid).
 *
 * Usage: router.get('/admin', verifyToken, requireRole('ecell_member'), handler)
 */
export function requireRole(role: UserRole) {
  return async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    if (!req.user?.uid) {
      res.status(401).json({ error: 'Unauthorised — no user found on request' });
      return;
    }

    try {
      const email = req.user.email?.toLowerCase() ?? '';
      if (role === 'ecell_member' && ALLOWED_ECELL_EMAILS.has(email)) {
        req.user.role = 'ecell_member';
        next();
        return;
      }

      const userDoc = await adminDb.collection('users').doc(req.user.uid).get();

      if (!userDoc.exists) {
        res.status(403).json({ error: 'Forbidden — user profile not found' });
        return;
      }

      const data = userDoc.data();
      const userRole = data?.role as UserRole | undefined;

      if (userRole !== role) {
        res.status(403).json({
          error: `Forbidden — requires role: ${role}`,
          yourRole: userRole ?? 'unknown',
        });
        return;
      }

      // Attach role to req.user for downstream handlers
      req.user!.role = userRole;
      next();
    } catch (err) {
      console.error('[requireRole] Firestore error:', err);
      res.status(500).json({ error: 'Internal server error during role check' });
    }
  };
}
