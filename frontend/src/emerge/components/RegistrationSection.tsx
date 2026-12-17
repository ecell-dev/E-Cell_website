import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Image from "./NextImageShim";
import { motion } from "framer-motion";
import { supabase } from "../../config/supabase";
import {
  CheckCircle2,
  User,
  Mail,
  Phone,
  School,
  ArrowRight,
  ArrowLeft,
  Download,
  RefreshCw,
  Copy,
  Check,
  Upload,
  FileCheck,
  AlertCircle,
  Calendar,
  Sparkles,
  Home,
} from "lucide-react";

interface IndividualFormData {
  participantName: string;
  participantEmail: string;
  participantPhone: string;
  collegeName: string;
  academicYear: string;
  branch: string;
  utrNumber: string;
  screenshotFile: File | null;
  screenshotPreview: string | null;
}

const INITIAL_FORM: IndividualFormData = {
  participantName: "",
  participantEmail: "",
  participantPhone: "",
  collegeName: "",
  academicYear: "3rd Year",
  branch: "Computer Science & Engineering",
  utrNumber: "",
  screenshotFile: null,
  screenshotPreview: null,
};

const OFFICIAL_UPI_ID = "yeswanthdasari1412-1@oksbi";
const OFFICIAL_PAYEE_NAME = "YESWANTH DASARI";
const REGISTRATION_FEE = 99;
const EVENT_DATES = "21–22 January 2027";
const MAX_SCREENSHOT_BYTES = 5 * 1024 * 1024;
const ALLOWED_SCREENSHOT_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
};

const COMMON_BRANCHES = [
  "Computer Science & Engineering",
  "Artificial Intelligence & Data Science",
  "Artificial Intelligence & Machine Learning",
  "Information Technology",
  "Electronics & Communication Engineering",
  "Electrical & Electronics Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Biomedical Engineering",
  "Chemical Engineering",
  "Pharmaceutical Engineering",
  "CS & Business Systems",
];

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

function generateUuid(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export default function RegistrationSection() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<IndividualFormData>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [copiedUPI, setCopiedUPI] = useState(false);
  const [registrationRefId, setRegistrationRefId] = useState<string | null>(null);
  const [step1Errors, setStep1Errors] = useState<string | null>(null);
  const [step2Errors, setStep2Errors] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setStep1Errors(null);
    setStep2Errors(null);
  };

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(OFFICIAL_UPI_ID);
    setCopiedUPI(true);
    setTimeout(() => setCopiedUPI(false), 2500);
  };

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_SCREENSHOT_TYPES[file.type]) {
      setStep2Errors("Please upload a PNG, JPG, or JPEG payment screenshot.");
      return;
    }
    if (file.size > MAX_SCREENSHOT_BYTES) {
      setStep2Errors("Screenshot must be 5 MB or smaller.");
      return;
    }

    setStep2Errors(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        screenshotFile: file,
        screenshotPreview: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  const validateStep1 = () => {
    if (!formData.participantName.trim()) return "Please enter your full name.";
    if (
      !formData.participantEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.participantEmail.trim())
    ) {
      return "Please enter a valid email address.";
    }
    const normalizedPhone = normalizeIndianPhone(formData.participantPhone);
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      return "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
    }
    if (!formData.collegeName.trim()) return "Please enter your college or institution.";
    if (!formData.academicYear.trim()) return "Please select your academic year.";
    if (!formData.branch.trim()) return "Please enter your branch or department.";
    return null;
  };

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateStep1();
    if (error) {
      setStep1Errors(error);
      return;
    }
    setStep1Errors(null);
    setCurrentStep(2);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUtr = formData.utrNumber.trim();
    if (!trimmedUtr || trimmedUtr.length < 6) {
      setStep2Errors("Please enter a valid UPI Transaction Reference ID (minimum 6 characters).");
      return;
    }
    if (!formData.screenshotFile) {
      setStep2Errors("Please upload your UPI payment screenshot (PNG, JPG, or JPEG, max 5 MB).");
      return;
    }
    if (!supabase) {
      setStep2Errors(
        "Supabase is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.",
      );
      return;
    }

    setStep2Errors(null);
    setIsSubmitting(true);
    setUploadProgress(20);

    try {
      const ext = ALLOWED_SCREENSHOT_TYPES[formData.screenshotFile.type] ?? "png";
      const uploadPath = `emerge-2027/${generateUuid()}.${ext}`;

      setUploadProgress(45);
      const { error: uploadError } = await supabase.storage
        .from("payment-proofs")
        .upload(uploadPath, formData.screenshotFile, {
          contentType: formData.screenshotFile.type,
          upsert: false,
        });

      if (uploadError) {
        throw new Error(`Failed to upload payment screenshot: ${uploadError.message}`);
      }

      setUploadProgress(75);
      const normalizedPhone = normalizeIndianPhone(formData.participantPhone);
      const { data: rpcData, error: rpcError } = await supabase.rpc(
        "submit_emerge_2027_registration",
        {
          p_participant_name: formData.participantName.trim(),
          p_participant_email: formData.participantEmail.trim().toLowerCase(),
          p_participant_phone: normalizedPhone,
          p_college_name: formData.collegeName.trim(),
          p_academic_year: formData.academicYear,
          p_branch: formData.branch.trim(),
          p_utr_number: trimmedUtr,
          p_screenshot_url: uploadPath,
        },
      );

      if (rpcError) {
        if (rpcError.code === "23505") {
          const msg = rpcError.message.toLowerCase();
          if (msg.includes("email")) {
            throw new Error("This email address is already registered for EMERGE'27.");
          }
          if (msg.includes("phone")) {
            throw new Error("This mobile number is already registered for EMERGE'27.");
          }
          if (msg.includes("utr")) {
            throw new Error("This UTR / Transaction Reference ID has already been submitted.");
          }
          throw new Error("A registration with these details already exists for EMERGE'27.");
        }
        throw new Error(rpcError.message);
      }

      const inserted = Array.isArray(rpcData) ? rpcData[0] : rpcData;
      if (!inserted?.id) {
        throw new Error("Registration saved but no reference ID was returned.");
      }

      setUploadProgress(100);
      setRegistrationRefId(inserted.id);
      setCurrentStep(3);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to submit registration. Please try again.";
      setStep2Errors(message);
      setUploadProgress(0);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setCurrentStep(1);
    setFormData(INITIAL_FORM);
    setRegistrationRefId(null);
    setUploadProgress(0);
    setStep1Errors(null);
    setStep2Errors(null);
  };

  return (
    <section
      id="registration"
      className="relative bg-transparent py-24 md:py-36 px-6 md:px-16 overflow-hidden select-none border-t border-[#19C9E8]/15"
      aria-label="Individual Registration for EMERGE'27"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(25,201,232,0.09)_0%,rgba(255,138,31,0.06)_40%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Eyebrow & Category */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#FF8A1F]" />
          <p className="text-xs font-mono tracking-widest text-[#FF8A1F] uppercase font-bold">
            EMERGE&apos;27 • INDIVIDUAL REGISTRATION
          </p>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-display font-extrabold emerge-title-gradient tracking-tight leading-[1] mb-4">
            Register for EMERGE&apos;27
          </h2>
          <p className="text-base md:text-xl text-[#8CA5C8] font-sans leading-relaxed">
            Reserve your individual pass for EMERGE&apos;27 at BVRIT Narsapur ({EVENT_DATES}). One individual registration of ₹{REGISTRATION_FEE} covers both days of the single-track event.
          </p>
        </div>

        {/* SECTION 5 — EVENT INFORMATION CARD */}
        <div className="mb-10 p-5 sm:p-6 rounded-3xl emerge-glass-card border border-[#19C9E8]/25">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-sm font-display font-extrabold text-white tracking-tight">
                  EMERGE&apos;27
                </span>
                <span className="text-xs font-mono text-[#19C9E8] uppercase tracking-wider font-bold">
                  • CIRCULAR ECONOMY FOR CREATIVITY
                </span>
              </div>
              <p className="text-xs text-[#8CA5C8] font-sans">
                One individual registration covers the complete two-day experience ({EVENT_DATES}).
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono shrink-0">
              <div className="px-3.5 py-2 rounded-xl bg-[#03142B] border border-white/10">
                <span className="text-[9px] uppercase text-[#8CA5C8] block">DATES</span>
                <span className="text-white font-bold flex items-center gap-1 mt-0.5">
                  <Calendar className="w-3 h-3 text-[#19C9E8] shrink-0" />
                  <span>{EVENT_DATES}</span>
                </span>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#03142B] border border-white/10">
                <span className="text-[9px] uppercase text-[#8CA5C8] block">REGISTRATION FEE</span>
                <span className="text-[#FF8A1F] font-bold block mt-0.5">₹{REGISTRATION_FEE}</span>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#03142B] border border-white/10">
                <span className="text-[9px] uppercase text-[#8CA5C8] block">REGISTRATION TYPE</span>
                <span className="text-white font-bold block mt-0.5">Individual</span>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#03142B] border border-white/10">
                <span className="text-[9px] uppercase text-[#8CA5C8] block">EVENT FORMAT</span>
                <span className="text-[#19C9E8] font-bold flex items-center gap-1 mt-0.5">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>Single Track</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* STEPPER PROGRESS INDICATOR BAR */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="grid grid-cols-3 gap-2 sm:gap-4 p-2 rounded-2xl emerge-glass-card">
            <button
              type="button"
              onClick={() => currentStep === 2 && setCurrentStep(1)}
              className={`flex items-center justify-center sm:justify-start gap-2.5 p-3 rounded-xl transition-all ${
                currentStep === 1
                  ? "bg-[#19C9E8]/15 border border-[#19C9E8] text-white"
                  : currentStep > 1
                    ? "bg-[#03142B] border border-white/5 text-[#19C9E8] cursor-pointer hover:bg-white/5"
                    : "bg-transparent text-[#8CA5C8] opacity-60"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                  currentStep === 1
                    ? "bg-[#19C9E8] text-[#03142B]"
                    : currentStep > 1
                      ? "bg-[#19C9E8]/20 text-[#19C9E8]"
                      : "bg-white/10 text-[#8CA5C8]"
                }`}
              >
                {currentStep > 1 ? <Check className="w-4 h-4" /> : "01"}
              </div>
              <div className="text-left hidden sm:block">
                <span className="text-[10px] font-mono text-[#8CA5C8] uppercase block">STEP 1</span>
                <span className="text-xs font-bold block truncate">Participant Details</span>
              </div>
            </button>

            <div
              className={`flex items-center justify-center sm:justify-start gap-2.5 p-3 rounded-xl transition-all ${
                currentStep === 2
                  ? "bg-[#FF8A1F]/15 border border-[#FF8A1F] text-white"
                  : currentStep > 2
                    ? "bg-[#03142B] border border-white/5 text-[#19C9E8]"
                    : "bg-transparent text-[#8CA5C8] opacity-60"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                  currentStep === 2
                    ? "bg-[#FF8A1F] text-[#03142B]"
                    : currentStep > 2
                      ? "bg-[#19C9E8]/20 text-[#19C9E8]"
                      : "bg-white/10 text-[#8CA5C8]"
                }`}
              >
                {currentStep > 2 ? <Check className="w-4 h-4" /> : "02"}
              </div>
              <div className="text-left hidden sm:block">
                <span className="text-[10px] font-mono text-[#8CA5C8] uppercase block">STEP 2</span>
                <span className="text-xs font-bold block truncate">
                  Payment (₹{REGISTRATION_FEE})
                </span>
              </div>
            </div>

            <div
              className={`flex items-center justify-center sm:justify-start gap-2.5 p-3 rounded-xl transition-all ${
                currentStep === 3
                  ? "bg-emerald-500/15 border border-emerald-500 text-white"
                  : "bg-transparent text-[#8CA5C8] opacity-60"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                  currentStep === 3
                    ? "bg-emerald-400 text-[#03142B]"
                    : "bg-white/10 text-[#8CA5C8]"
                }`}
              >
                {currentStep === 3 ? <Check className="w-4 h-4" /> : "03"}
              </div>
              <div className="text-left hidden sm:block">
                <span className="text-[10px] font-mono text-[#8CA5C8] uppercase block">STEP 3</span>
                <span className="text-xs font-bold block truncate">Confirmation</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-9 md:p-10 rounded-3xl emerge-glass-card relative">
              {/* STEP 1: PARTICIPANT DETAILS */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
                    <div>
                      <span className="text-[10px] font-mono text-[#19C9E8] uppercase tracking-wider block font-bold">
                        SECTION A • PARTICIPANT DETAILS
                      </span>
                      <h3 className="text-xl font-display font-bold text-white">
                        Individual Participant Credentials
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#19C9E8]/15 border border-[#19C9E8]/30 text-[10px] font-mono text-[#19C9E8] font-bold">
                      FEE: ₹{REGISTRATION_FEE}
                    </span>
                  </div>

                  {step1Errors && (
                    <div className="mb-5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2 text-xs font-mono text-red-300">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{step1Errors}</span>
                    </div>
                  )}

                  <form onSubmit={handleNextToPayment} className="space-y-5">
                    {/* Full Name & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-[#F7F9FC] mb-2 uppercase tracking-wider">
                          Full Name *
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            name="participantName"
                            value={formData.participantName}
                            onChange={handleChange}
                            placeholder="e.g. Rahul Sharma"
                            className="w-full px-4 py-3 pr-10 rounded-xl bg-[#03142B] border border-white/10 text-white placeholder-[#4C658A] focus:outline-none focus:border-[#19C9E8] text-sm transition-colors"
                          />
                          <User className="w-4 h-4 text-[#8CA5C8] absolute right-3.5 top-3.5 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#F7F9FC] mb-2 uppercase tracking-wider">
                          Email Address *
                        </label>
                        <div className="relative">
                          <input
                            type="email"
                            required
                            name="participantEmail"
                            value={formData.participantEmail}
                            onChange={handleChange}
                            placeholder="rahul@example.com"
                            className="w-full px-4 py-3 pr-10 rounded-xl bg-[#03142B] border border-white/10 text-white placeholder-[#4C658A] focus:outline-none focus:border-[#19C9E8] text-sm transition-colors"
                          />
                          <Mail className="w-4 h-4 text-[#8CA5C8] absolute right-3.5 top-3.5 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    {/* Mobile Number & College */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-[#F7F9FC] mb-2 uppercase tracking-wider">
                          Mobile Number *
                        </label>
                        <div className="relative">
                          <input
                            type="tel"
                            required
                            name="participantPhone"
                            value={formData.participantPhone}
                            onChange={handleChange}
                            placeholder="9876543210"
                            className="w-full px-4 py-3 pr-10 rounded-xl bg-[#03142B] border border-white/10 text-white placeholder-[#4C658A] focus:outline-none focus:border-[#19C9E8] text-sm transition-colors"
                          />
                          <Phone className="w-4 h-4 text-[#8CA5C8] absolute right-3.5 top-3.5 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#F7F9FC] mb-2 uppercase tracking-wider">
                          College / Institution *
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            name="collegeName"
                            value={formData.collegeName}
                            onChange={handleChange}
                            placeholder="e.g. BVRIT Narsapur"
                            className="w-full px-4 py-3 pr-10 rounded-xl bg-[#03142B] border border-white/10 text-white placeholder-[#4C658A] focus:outline-none focus:border-[#19C9E8] text-sm transition-colors"
                          />
                          <School className="w-4 h-4 text-[#8CA5C8] absolute right-3.5 top-3.5 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    {/* Academic Year & Branch */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-[#F7F9FC] mb-2 uppercase tracking-wider">
                          Academic Year *
                        </label>
                        <select
                          name="academicYear"
                          value={formData.academicYear}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#03142B] border border-white/10 text-white focus:outline-none focus:border-[#19C9E8] text-sm font-medium"
                        >
                          <option value="1st Year">1st Year</option>
                          <option value="2nd Year">2nd Year</option>
                          <option value="3rd Year">3rd Year</option>
                          <option value="4th Year">4th Year</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#F7F9FC] mb-2 uppercase tracking-wider">
                          Branch / Department *
                        </label>
                        <input
                          type="text"
                          required
                          list="emerge-branch-options"
                          name="branch"
                          value={formData.branch}
                          onChange={handleChange}
                          placeholder="e.g. Computer Science & Engineering"
                          className="w-full px-4 py-3 rounded-xl bg-[#03142B] border border-white/10 text-white placeholder-[#4C658A] focus:outline-none focus:border-[#19C9E8] text-sm transition-colors"
                        />
                        <datalist id="emerge-branch-options">
                          {COMMON_BRANCHES.map((branchOption) => (
                            <option key={branchOption} value={branchOption} />
                          ))}
                        </datalist>
                      </div>
                    </div>

                    {/* Proceed to Payment Button */}
                    <div className="pt-3">
                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-[#19C9E8] to-[#0E9BB5] hover:from-[#22D8F8] hover:to-[#19C9E8] text-[#03142B] font-display font-extrabold text-sm uppercase tracking-wider shadow-[0_0_25px_rgba(25,201,232,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>PROCEED TO PAYMENT (₹{REGISTRATION_FEE})</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* STEP 2: PAYMENT COMPLETION */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
                    <div>
                      <span className="text-[10px] font-mono text-[#FF8A1F] uppercase tracking-wider block font-bold">
                        STEP 2 OF 2 • PAYMENT SUBMISSION
                      </span>
                      <h3 className="text-xl font-display font-bold text-white">
                        Scan UPI QR &amp; Upload Proof
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono text-[#8CA5C8] block">Registration Fee</span>
                      <span className="text-xl font-display font-bold text-[#FF8A1F]">
                        ₹{REGISTRATION_FEE}
                      </span>
                    </div>
                  </div>

                  {step2Errors && (
                    <div className="mb-5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2 text-xs font-mono text-red-300">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{step2Errors}</span>
                    </div>
                  )}

                  {/* Existing Payment QR + UPI Box */}
                  <div className="p-5 rounded-2xl bg-[#03142B] border border-white/10 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-5 flex flex-col items-center text-center">
                        <div className="relative w-48 sm:w-52 rounded-2xl p-3 bg-white shadow-xl flex flex-col items-center justify-center border-2 border-[#19C9E8]">
                          <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-gray-100 w-full justify-center">
                            <span className="w-6 h-6 rounded-full bg-[#E91E63] text-white flex items-center justify-center text-xs font-bold font-sans">
                              Y
                            </span>
                            <span className="text-xs font-bold text-gray-800 font-sans tracking-tight">
                              {OFFICIAL_PAYEE_NAME}
                            </span>
                          </div>
                          <div className="relative w-40 h-40">
                            <Image
                              src="/images/emerge/payment-qr-square.png"
                              alt={`Scan UPI QR Code for ₹${REGISTRATION_FEE} Payment`}
                              fill
                              className="object-contain"
                              unoptimized
                            />
                          </div>
                          <span className="text-[10px] font-mono font-semibold text-gray-600 mt-2">
                            {OFFICIAL_UPI_ID}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-[#19C9E8] mt-2.5 block font-semibold">
                          SCAN TO PAY WITH ANY UPI APP
                        </span>
                        <span className="text-[9px] font-mono text-[#8CA5C8]">
                          GPay • PhonePe • Paytm • BHIM
                        </span>
                      </div>

                      <div className="md:col-span-7 space-y-3.5 font-mono text-xs">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] uppercase text-[#8CA5C8]">
                              OFFICIAL UPI ID
                            </span>
                            <span className="text-[10px] text-[#19C9E8] font-bold">
                              PAYEE: {OFFICIAL_PAYEE_NAME}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              readOnly
                              value={OFFICIAL_UPI_ID}
                              className="px-3.5 py-2.5 rounded-xl bg-[#061D3C] border border-white/10 text-white font-mono text-xs w-full select-all"
                            />
                            <button
                              type="button"
                              onClick={handleCopyUPI}
                              className="px-3 py-2.5 rounded-xl bg-[#19C9E8]/15 hover:bg-[#19C9E8]/25 text-[#19C9E8] border border-[#19C9E8]/40 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer font-bold"
                              title="Copy UPI ID"
                            >
                              {copiedUPI ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  <span className="text-emerald-400 text-[11px]">COPIED</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span className="text-[11px]">COPY</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#061D3C] border border-white/5 flex items-center justify-between">
                          <span className="text-[#8CA5C8]">Registration Fee:</span>
                          <span className="text-sm font-bold text-[#FF8A1F]">
                            ₹{REGISTRATION_FEE}.00 INR
                          </span>
                        </div>

                        <div className="text-[11px] text-[#8CA5C8] leading-relaxed space-y-1">
                          <p>1. Open GPay, PhonePe, Paytm, or BHIM.</p>
                          <p>
                            2. Scan the QR code or transfer ₹{REGISTRATION_FEE} directly to{" "}
                            <strong className="text-white">{OFFICIAL_UPI_ID}</strong>.
                          </p>
                          <p>3. Enter your UTR / Transaction Reference Number and upload the payment screenshot below.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* UTR & Screenshot Form */}
                  <form onSubmit={handleFinalSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-[#F7F9FC] mb-1.5 uppercase tracking-wider">
                        UTR / Transaction Reference Number *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          name="utrNumber"
                          value={formData.utrNumber}
                          onChange={handleChange}
                          placeholder="e.g. 403912345678"
                          className="w-full px-4 py-3 pr-10 rounded-xl bg-[#03142B] border border-white/10 text-white placeholder-[#4C658A] focus:outline-none focus:border-[#FF8A1F] text-sm font-mono transition-colors"
                        />
                        <FileCheck className="w-4 h-4 text-[#FF8A1F] absolute right-3.5 top-3.5 pointer-events-none" />
                      </div>
                      <span className="text-[10px] font-mono text-[#8CA5C8] mt-1 block">
                        Found in your payment app under &ldquo;UPI Transaction ID&rdquo; or &ldquo;UTR&rdquo;.
                      </span>
                    </div>

                    {/* Screenshot Upload (PNG, JPG, JPEG, max 5 MB) */}
                    <div>
                      <label className="block text-xs font-mono text-[#F7F9FC] mb-1.5 uppercase tracking-wider">
                        Payment Screenshot * (PNG, JPG, JPEG • Max 5 MB)
                      </label>
                      <div className="flex flex-wrap items-center gap-3">
                        <label className="px-4 py-2.5 rounded-xl bg-[#03142B] border border-white/10 hover:border-[#19C9E8]/40 text-xs font-mono text-[#8CA5C8] hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                          <Upload className="w-4 h-4 text-[#19C9E8]" />
                          <span>
                            {formData.screenshotPreview
                              ? "Replace Screenshot"
                              : "Upload Screenshot..."}
                          </span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg"
                            onChange={handleScreenshotUpload}
                            className="hidden"
                          />
                        </label>
                        {formData.screenshotFile && (
                          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate max-w-[220px]">
                              {formData.screenshotFile.name}
                            </span>
                          </span>
                        )}
                      </div>

                      {formData.screenshotPreview && (
                        <div className="mt-3 p-3 rounded-2xl bg-[#03142B] border border-white/10 inline-flex items-center gap-4">
                          <img
                            src={formData.screenshotPreview}
                            alt="Uploaded payment screenshot preview"
                            className="w-20 h-20 object-cover rounded-xl border border-white/10"
                          />
                          <div className="text-xs font-mono text-[#8CA5C8] space-y-1">
                            <p className="text-white font-semibold">Screenshot Ready</p>
                            <p>Status after submit: Pending verification</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {isSubmitting && (
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[11px] font-mono text-[#19C9E8]">
                          <span>Uploading proof &amp; saving registration...</span>
                          <span>{uploadProgress}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#19C9E8] to-[#FF8A1F] transition-all duration-300"
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        disabled={isSubmitting}
                        className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-[#03142B] hover:bg-white/5 border border-white/10 text-xs font-mono text-[#8CA5C8] hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Edit Details</span>
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:flex-1 py-4 rounded-xl bg-gradient-to-r from-[#FF8A1F] to-[#E06D05] hover:from-[#FFA043] hover:to-[#FF8A1F] text-[#03142B] font-display font-extrabold text-sm uppercase tracking-wider shadow-[0_0_25px_rgba(255,138,31,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <span>SUBMITTING REGISTRATION...</span>
                        ) : (
                          <>
                            <span>SUBMIT REGISTRATION (₹{REGISTRATION_FEE})</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* STEP 3: REGISTRATION CONFIRMATION */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-[0_0_25px_rgba(16,185,129,0.3)]">
                    <CheckCircle2 className="w-9 h-9 text-emerald-400" />
                  </div>

                  <span className="text-xs font-mono text-[#FF8A1F] uppercase tracking-widest font-semibold block mb-1">
                    EMERGE&apos;27 • REGISTRATION SUCCESSFUL
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                    Registration Received!
                  </h3>
                  <p className="text-xs md:text-sm text-[#8CA5C8] max-w-md mx-auto mb-6">
                    Thank you for registering for <strong className="text-white">EMERGE&apos;27</strong> ({EVENT_DATES}). Your payment screenshot and UTR have been submitted and are currently{" "}
                    <strong className="text-[#FF8A1F]">Pending verification</strong>.
                  </p>

                  <div className="p-4 rounded-2xl bg-[#03142B] border border-white/10 max-w-md mx-auto mb-6 text-left font-mono text-xs space-y-2">
                    <div className="flex justify-between gap-3">
                      <span className="text-[#8CA5C8] shrink-0">Reference ID:</span>
                      <span className="text-[#19C9E8] font-bold break-all text-right">
                        {registrationRefId ?? "Pending"}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#8CA5C8]">Participant:</span>
                      <span className="text-white font-bold text-right">
                        {formData.participantName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#8CA5C8]">Email:</span>
                      <span className="text-white text-right break-all">
                        {formData.participantEmail}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#8CA5C8]">Event Dates:</span>
                      <span className="text-white text-right">{EVENT_DATES}</span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#8CA5C8]">Registration Fee:</span>
                      <span className="text-white font-bold">₹{REGISTRATION_FEE}</span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#8CA5C8]">Payment Status:</span>
                      <span className="text-[#FF8A1F] font-bold">Pending verification</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        navigate("/");
                        window.scrollTo(0, 0);
                      }}
                      className="btn-primary text-xs px-5 py-3 flex items-center gap-2 cursor-pointer"
                    >
                      <Home className="w-3.5 h-3.5" />
                      <span>Return to Homepage</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-4 py-3 rounded-xl bg-[#03142B] border border-white/10 hover:border-[#19C9E8]/40 text-xs font-mono text-[#8CA5C8] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Print Confirmation</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-3 rounded-xl text-xs font-mono text-[#8CA5C8] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>New Registration</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Right Live Pass Preview (5 cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <span className="text-[10px] font-mono text-[#19C9E8] uppercase tracking-widest block mb-3 font-semibold">
                LIVE PARTICIPANT PASS PREVIEW
              </span>

              <div className="rounded-3xl p-1 bg-gradient-to-br from-[#19C9E8]/40 via-white/10 to-[#FF8A1F]/40 shadow-[0_0_40px_rgba(25,201,232,0.2)]">
                <div className="rounded-[22px] bg-[#061D3C] p-6 border border-white/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#19C9E8]/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                    <div>
                      <h4 className="font-display font-extrabold text-xl text-white tracking-tight">
                        EMERGE&apos;27
                      </h4>
                      <span className="text-[9px] font-mono text-[#19C9E8] uppercase tracking-widest block">
                        E-CELL BVRIT • {EVENT_DATES}
                      </span>
                    </div>
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-[#19C9E8]/40 shadow-lg bg-[#03142B]/80">
                      <Image
                        src="/images/emerge/ecell-brand-logo.png"
                        alt="E-Cell BVRIT Logo"
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </div>

                  <div className="space-y-3 mb-5 font-mono">
                    <div>
                      <span className="text-[9px] uppercase text-[#8CA5C8] block">
                        PARTICIPANT NAME
                      </span>
                      <span className="text-base font-bold text-white block truncate">
                        {formData.participantName || "Your Full Name"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[9px] uppercase text-[#8CA5C8] block">
                          INSTITUTION
                        </span>
                        <span className="text-[#19C9E8] font-medium block truncate">
                          {formData.collegeName || "BVRIT Narsapur"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase text-[#8CA5C8] block">
                          YEAR &amp; BRANCH
                        </span>
                        <span className="text-white block truncate">
                          {formData.academicYear} • {formData.branch || "CSE"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[9px] uppercase text-[#8CA5C8] block">PASS TYPE</span>
                        <span className="text-[#FF8A1F] font-bold block">
                          INDIVIDUAL (₹{REGISTRATION_FEE})
                        </span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase text-[#8CA5C8] block">
                          PAYMENT STATUS
                        </span>
                        <span
                          className={`font-bold block ${
                            currentStep === 3
                              ? "text-[#FF8A1F]"
                              : currentStep === 2
                                ? "text-[#FF8A1F]"
                                : "text-[#8CA5C8]"
                          }`}
                        >
                          {currentStep === 3
                            ? "PENDING VERIFICATION"
                            : currentStep === 2
                              ? "AWAITING PROOF"
                              : "NOT SUBMITTED"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs pt-1 border-t border-white/5">
                      <div>
                        <span className="text-[9px] uppercase text-[#8CA5C8] block">
                          EVENT FORMAT
                        </span>
                        <span className="text-[#F7F9FC] text-[11px] block truncate">
                          Single Track • 2-Day Pass
                        </span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase text-[#8CA5C8] block">
                          REFERENCE ID
                        </span>
                        <span className="text-[#19C9E8] font-bold block truncate">
                          {registrationRefId ? registrationRefId.slice(0, 13) + "…" : "Issued on submit"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#03142B]/90 border border-white/5 space-y-1.5 text-[11px] font-mono text-[#8CA5C8] mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#19C9E8]" />
                      <span>Full 2-Day Access ({EVENT_DATES})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF8A1F]" />
                      <span>Circular Economy for Creativity Summit</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#19C9E8]" />
                      <span>Single-Track Experience &amp; Certificate</span>
                    </div>
                  </div>

                  <div className="text-[9px] font-mono text-[#8CA5C8] text-center pt-2 border-t border-white/5 flex items-center justify-between">
                    <span>VENUE: BVRIT NARSAPUR</span>
                    <span className="text-[#19C9E8]">FEE: ₹{REGISTRATION_FEE}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
