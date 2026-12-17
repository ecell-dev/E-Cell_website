import { useState, useRef, useEffect, useCallback } from "react";
import {
  Upload,
  User,
  Download,
  RotateCcw,
  Sparkles,
  ZoomIn,
  Move,
  CheckCircle2,
  FileImage,
  Share2,
} from "lucide-react";

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 1801;

// Coordinates on the 1200 x 1801 canvas
const CIRCLE_CX = 600;
const CIRCLE_CY = 760;
const CIRCLE_RADIUS = 256;
const BANNER_Y = 1161;

export default function EmergeIdGenerator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // User input states
  const [participantName, setParticipantName] = useState("");
  const [photoSrc, setPhotoSrc] = useState<string | null>(null);
  const [photoImg, setPhotoImg] = useState<HTMLImageElement | null>(null);

  // Photo transformation states
  const [zoom, setZoom] = useState<number>(1);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);

  // UI interaction states
  const [isDragging, setIsDragging] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [participantId, setParticipantId] = useState("EMG-27-0001");

  // Cached template assets
  const frameImgRef = useRef<HTMLImageElement | null>(null);
  const [assetsLoaded, setAssetsLoaded] = useState(false);

  // Initialize participant token on mount
  useEffect(() => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setParticipantId(`EMG-27-${randomNum}`);
  }, []);

  // Preload high-res illustrated frame image
  useEffect(() => {
    const frame = new window.Image();
    frame.crossOrigin = "anonymous";
    frame.src = "/images/emerge/emerge-id-frame-highres.png";
    frame.onload = () => {
      frameImgRef.current = frame;
      setAssetsLoaded(true);
    };
  }, []);

  // Handle uploaded image file
  const processImageFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (JPG, PNG, WebP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPhotoSrc(result);

      const img = new window.Image();
      img.onload = () => {
        setPhotoImg(img);
        setZoom(1);
        setPanX(0);
        setPanY(0);
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processImageFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processImageFile(file);
  };

  // Render to canvas
  const renderBadge = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 1. Fill base cream background
    ctx.fillStyle = "#FAF6ED";
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // 2. Draw circular photograph or fallback silhouette
    ctx.save();
    ctx.beginPath();
    ctx.arc(CIRCLE_CX, CIRCLE_CY, CIRCLE_RADIUS, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    if (photoImg) {
      // Calculate aspect ratio covering the circle
      const circleD = CIRCLE_RADIUS * 2;
      const imgAspect = photoImg.width / photoImg.height;
      let drawW = circleD;
      let drawH = circleD;

      if (imgAspect > 1) {
        drawW = circleD * imgAspect;
      } else {
        drawH = circleD / imgAspect;
      }

      // Apply user zoom and pan
      drawW *= zoom;
      drawH *= zoom;

      const posX = CIRCLE_CX - drawW / 2 + panX;
      const posY = CIRCLE_CY - drawH / 2 + panY;

      ctx.drawImage(photoImg, posX, posY, drawW, drawH);
    } else {
      // Elegant default silhouette placeholder
      ctx.fillStyle = "#E5E0D5";
      ctx.fillRect(CIRCLE_CX - CIRCLE_RADIUS, CIRCLE_CY - CIRCLE_RADIUS, CIRCLE_RADIUS * 2, CIRCLE_RADIUS * 2);

      // Silhouette head
      ctx.fillStyle = "#A8A296";
      ctx.beginPath();
      ctx.arc(CIRCLE_CX, CIRCLE_CY - 40, 75, 0, Math.PI * 2);
      ctx.fill();

      // Silhouette shoulders
      ctx.beginPath();
      ctx.arc(CIRCLE_CX, CIRCLE_CY + 180, 160, Math.PI, 0, false);
      ctx.fill();

      // Placeholder prompt text
      ctx.fillStyle = "#6B6559";
      ctx.font = "bold 24px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("UPLOAD PHOTOGRAPH", CIRCLE_CX, CIRCLE_CY + 85);
    }
    ctx.restore();

    // 3. Draw high-resolution illustrated frame on top (includes pristine QR code, barcode, and participant badge)
    if (frameImgRef.current) {
      ctx.drawImage(frameImgRef.current, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }

    // 4. Draw Dynamic Participant Name Banner (cleanly centered without overlapping)
    ctx.save();
    const displayName = participantName.trim() ? participantName.trim().toUpperCase() : "YOUR NAME";

    // Auto-calculate font size to prevent overflow
    let fontSize = 42;
    if (displayName.length > 24) {
      fontSize = 26;
    } else if (displayName.length > 18) {
      fontSize = 32;
    } else if (displayName.length > 14) {
      fontSize = 36;
    }

    ctx.font = `800 ${fontSize}px 'Plus Jakarta Sans', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Text shadow
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;

    // Draw name with golden sparkles
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(`✦  ${displayName}  ✦`, CIRCLE_CX, BANNER_Y);
    ctx.restore();
  }, [participantName, photoImg, zoom, panX, panY]);

  // Re-render when any input changes
  useEffect(() => {
    if (assetsLoaded) {
      renderBadge();
    }
  }, [assetsLoaded, renderBadge]);

  // Trigger download as high-res PNG
  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsDownloading(true);

    try {
      // Ensure latest render is fresh
      renderBadge();

      const imageURL = canvas.toDataURL("image/png");
      const cleanName = participantName.trim()
        ? participantName.trim().replace(/[^a-zA-Z0-9]/g, "_")
        : "Participant";
      const fileName = `EMERGE27_${cleanName}_${participantId}.png`;

      const link = document.createElement("a");
      link.href = imageURL;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error("Error exporting ID card:", err);
      alert("Failed to export image. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleGenerateClick = () => {
    setIsGenerating(true);
    renderBadge();
    setTimeout(() => {
      setIsGenerating(false);
      // Smooth scroll to preview on mobile
      if (window.innerWidth < 1024) {
        document.getElementById("badge-preview-col")?.scrollIntoView({ behavior: "smooth" });
      }
    }, 400);
  };

  return (
    <section
      id="emerge-id"
      className="relative bg-transparent py-24 md:py-36 px-6 md:px-16 overflow-hidden select-none border-t border-[#19C9E8]/15"
      aria-label="Create Your Personalized EMERGE'27 Identity Card"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -right-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(25,201,232,0.1)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(255,138,31,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#19C9E8]" />
          <p className="text-xs font-mono tracking-widest text-[#19C9E8] uppercase font-bold">
            PERSONALIZED PARTICIPANT BADGE
          </p>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-display font-extrabold emerge-title-gradient tracking-tight leading-[1] mb-4">
            Create Your EMERGE ID
          </h2>
          <p className="text-base md:text-xl text-[#8CA5C8] font-sans leading-relaxed">
            Be part of the creative cycle. Generate your personalized EMERGE&apos;27 identity card and share your participation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN: 2 SIMPLE MANDATORY INPUTS & CONTROLS (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-7 sm:p-9 rounded-3xl emerge-glass-card relative">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#19C9E8] animate-pulse" />
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    PARTICIPANT CREDENTIALS
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#FF8A1F]/15 border border-[#FF8A1F]/30 text-[#FF8A1F] font-bold">
                  LIVE INSTANT PREVIEW
                </span>
              </div>

              {/* INPUT 1: PARTICIPANT NAME */}
              <div className="mb-6">
                <label className="block text-xs font-mono text-[#F7F9FC] mb-2 uppercase tracking-wider">
                  Input 1 — Participant Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={participantName}
                    onChange={(e) => setParticipantName(e.target.value)}
                    placeholder="Enter your full name"
                    maxLength={40}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#03142B] border border-white/10 text-white placeholder-[#4C658A] focus:outline-none focus:border-[#19C9E8] text-sm font-sans transition-colors"
                  />
                  <User className="w-4 h-4 text-[#8CA5C8] absolute right-3.5 top-3.5 pointer-events-none" />
                </div>
                <span className="text-[10px] font-mono text-[#8CA5C8] mt-1.5 block">
                  Automatically reflected on the central navy name banner.
                </span>
              </div>

              {/* INPUT 2: UPLOAD PHOTOGRAPH */}
              <div className="mb-6">
                <label className="block text-xs font-mono text-[#F7F9FC] mb-2 uppercase tracking-wider">
                  Input 2 — Upload Your Photograph *
                </label>

                {!photoSrc ? (
                  /* Drag and drop upload zone */
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`p-6 sm:p-8 rounded-2xl border-2 border-dashed transition-all text-center flex flex-col items-center justify-center cursor-pointer ${
                      isDragging
                        ? "border-[#19C9E8] bg-[#19C9E8]/10"
                        : "border-white/15 bg-[#03142B] hover:border-[#19C9E8]/50"
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#19C9E8]/10 border border-[#19C9E8]/30 flex items-center justify-center text-[#19C9E8] mb-3">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-sans text-white font-semibold mb-1">
                      Drag &amp; drop your photo here, or{" "}
                      <label className="text-[#19C9E8] hover:underline cursor-pointer">
                        browse files
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleFileInput}
                          className="hidden"
                        />
                      </label>
                    </p>
                    <span className="text-[11px] font-mono text-[#8CA5C8]">
                      Supports JPG, JPEG, PNG, and WebP (Max 10MB)
                    </span>
                  </div>
                ) : (
                  /* Photo uploaded: Show crop / zoom / reposition controls */
                  <div className="p-5 rounded-2xl bg-[#03142B] border border-white/10 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileImage className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-mono text-emerald-400 font-bold">
                          Photograph Loaded
                        </span>
                      </div>
                      <label className="text-[11px] font-mono text-[#19C9E8] hover:underline cursor-pointer">
                        Replace Photo
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleFileInput}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {/* Zoom Slider */}
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#8CA5C8] mb-1">
                        <span className="flex items-center gap-1">
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>Zoom Photo</span>
                        </span>
                        <span className="text-white">{zoom.toFixed(1)}x</span>
                      </div>
                      <input
                        type="range"
                        min="0.8"
                        max="2.5"
                        step="0.05"
                        value={zoom}
                        onChange={(e) => setZoom(parseFloat(e.target.value))}
                        className="w-full accent-[#19C9E8] cursor-pointer"
                      />
                    </div>

                    {/* Pan X and Pan Y Sliders */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="flex items-center justify-between text-[10px] font-mono text-[#8CA5C8] mb-1">
                          <span className="flex items-center gap-1">
                            <Move className="w-3 h-3" />
                            <span>Pan X</span>
                          </span>
                          <span className="text-white">{panX}px</span>
                        </div>
                        <input
                          type="range"
                          min="-120"
                          max="120"
                          step="2"
                          value={panX}
                          onChange={(e) => setPanX(parseInt(e.target.value))}
                          className="w-full accent-[#19C9E8] cursor-pointer"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-[10px] font-mono text-[#8CA5C8] mb-1">
                          <span className="flex items-center gap-1">
                            <Move className="w-3 h-3" />
                            <span>Pan Y</span>
                          </span>
                          <span className="text-white">{panY}px</span>
                        </div>
                        <input
                          type="range"
                          min="-120"
                          max="120"
                          step="2"
                          value={panY}
                          onChange={(e) => setPanY(parseInt(e.target.value))}
                          className="w-full accent-[#19C9E8] cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setZoom(1);
                          setPanX(0);
                          setPanY(0);
                        }}
                        className="text-[10px] font-mono text-[#8CA5C8] hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset Positioning</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* ACTION BUTTONS */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleGenerateClick}
                  disabled={isGenerating}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#19C9E8] to-[#0E9BB5] hover:from-[#22D8F8] hover:to-[#19C9E8] text-[#03142B] font-display font-extrabold text-sm uppercase tracking-wider shadow-[0_0_25px_rgba(25,201,232,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isGenerating ? "GENERATING EMERGE ID..." : "GENERATE MY EMERGE ID"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#FF8A1F] to-[#E06D05] hover:from-[#FFA043] hover:to-[#FF8A1F] text-[#03142B] font-display font-extrabold text-sm uppercase tracking-wider shadow-[0_0_25px_rgba(255,138,31,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {isDownloading ? "RENDERING HIGH-RES PNG..." : "DOWNLOAD ID CARD (1200 × 1800 PNG)"}
                  </span>
                </button>
              </div>

              {downloadSuccess && (
                <div className="mt-4 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center gap-2 text-xs font-mono text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Downloaded high-resolution ID card successfully!</span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: LIVE BADGE PREVIEW (6 cols) */}
          <div id="badge-preview-col" className="lg:col-span-6 flex flex-col items-center">
            <div className="sticky top-20 w-full flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-3 text-xs font-mono">
                <span className="text-[#19C9E8] uppercase tracking-widest font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>LIVE BADGE PREVIEW</span>
                </span>
                <span className="text-[#8CA5C8] text-[11px]">
                  1200 × 1800 • HIGH-RES PNG
                </span>
              </div>

              {/* The Live Render Canvas Container */}
              <div className="relative w-full max-w-[430px] rounded-[28px] p-2 bg-gradient-to-br from-[#19C9E8]/30 via-white/10 to-[#FF8A1F]/30 shadow-[0_12px_60px_rgba(3,20,43,0.9)] overflow-hidden">
                <div className="rounded-[22px] overflow-hidden bg-[#FAF6ED] shadow-2xl relative">
                  <canvas
                    ref={canvasRef}
                    width={CANVAS_WIDTH}
                    height={CANVAS_HEIGHT}
                    className="w-full h-auto block select-none pointer-events-none"
                    style={{ aspectRatio: "1200 / 1801" }}
                  />
                </div>
              </div>

              {/* Social Share / Tip */}
              <div className="mt-4 text-center">
                <p className="text-xs font-mono text-[#8CA5C8] flex items-center justify-center gap-1.5">
                  <Share2 className="w-3.5 h-3.5 text-[#19C9E8]" />
                  <span>Share your EMERGE&apos;27 ID card on Instagram &amp; LinkedIn! Tag @ecell_bvrit</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

