import { useLang } from "@/contexts/LanguageContext";
import { useState, useRef } from "react";
import { Play, X, Pause, Volume2, VolumeX } from "lucide-react";
import img1 from "@/assets/p2.png";
import img2 from "@/assets/p3.png";
import img3 from "@/assets/p4.png";
import img4 from "@/assets/p5.png";
import img5 from "@/assets/p6.png";
import img6 from "@/assets/p7.png";
import img7 from "@/assets/p8.png";
import img8 from "@/assets/p9.png";
import img9 from "@/assets/p10.png";
import img10 from "@/assets/p11.png";
import img11 from "@/assets/p12.png";
import img12 from "@/assets/293d7b056d86661d0f832abbfbfb3595.png";
import img13 from "@/assets/6F981C40-138A-4CF9-97FC-F1B7333F3798_1_201_a.png";
import img14 from "@/assets/IMG_0690 (1).png";
import img15 from "@/assets/IMG_8110.png";
import img16 from "@/assets/b8e9e234169499807fbe82d40d329831.png";
import img17 from "@/assets/bafaa19f10e0b8a787416716bb69f6e8.png";
import img18 from "@/assets/Ashraf.png";
import img19 from "@/assets/A2.png";
import img20 from "@/assets/A3.png";
import video1 from "@/assets/52727bd5f2ea200de256d34ac6c8177c.MOV";
import video2 from "@/assets/ba11c8187e257f5be32db927ba0a75fa.MOV";
import video3 from "@/assets/copy_7204F2FB-CC10-46A8-A473-7E1FD4EA9AC0.MOV";
import video4 from "@/assets/copy_EF6FEC0D-3BB3-4BC9-8E4F-0DAFA8CA7D56.MOV";
import video5 from "@/assets/d5e568394535fa0b9b238685eaad2583.MOV";
import heroVideo from "@/assets/hero-wedding.jpg";

const categories = [
  { en: "Weddings", ar: "أفراح", images: [img1, img18, img3, img4] },
  {images: [img5, img6, img7, img8] },
  {images: [img9, img10, img11, img12] },
  {images: [img13, img20, img19, img16] },
];

const reels = [
  { en: "Reel 1", ar: "ريل 1", video: video1 },
  { en: "Reel 2", ar: "ريل 2", video: video2 },
  { en: "Reel 3", ar: "ريل 3", video: video3 },
  { en: "Reel 4", ar: "ريل 4", video: video4 },
  { en: "Reel 5", ar: "ريل 5", video: video5 },
];

const VideoPlayer = ({ src, title }: { src: string; title: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleFullscreenClick = () => {
    setIsFullscreen(true);
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleCloseFullscreen = () => {
    setIsFullscreen(false);
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  const handlePlayPauseFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <>
      <div 
        className="relative w-full h-full bg-card border border-border rounded-lg overflow-hidden group cursor-pointer"
        onClick={handleFullscreenClick}
      >
        <video
          ref={videoRef}
          src={src}
          className="w-full h-full object-cover"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
        {!isPlaying && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center hover:bg-black/50 transition-colors">
            <button className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-primary-foreground fill-primary-foreground" />
            </button>
          </div>
        )}
      </div>

      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            <video
              ref={videoRef}
              src={src}
              className="w-full h-full object-contain"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
            
            {/* Close Button */}
            <button
              onClick={handleCloseFullscreen}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center hover:scale-110 transition-transform z-10"
            >
              <X className="w-6 h-6 text-primary-foreground" />
            </button>

            {/* Controls */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4 z-10">
              {/* Play/Pause Button */}
              <button
                onClick={handlePlayPauseFullscreen}
                className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center hover:scale-110 transition-transform"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-primary-foreground fill-primary-foreground" />
                ) : (
                  <Play className="w-6 h-6 text-primary-foreground fill-primary-foreground" />
                )}
              </button>

              {/* Mute/Unmute Button */}
              <button
                onClick={handleMuteToggle}
                className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center hover:scale-110 transition-transform"
              >
                {isMuted ? (
                  <VolumeX className="w-6 h-6 text-primary-foreground" />
                ) : (
                  <Volume2 className="w-6 h-6 text-primary-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const PortfolioPage = () => {
  const { t } = useLang();

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground">
            {t("Portfolio", "أعمالنا")}
          </h1>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto mb-4" />
          <p className="text-muted-foreground">
            {t("Browse our latest work", "تصفح أحدث أعمالنا")}
          </p>
        </div>

        {categories.map((cat, ci) => (
          <div key={ci} className="mb-16">
            <h2 className="text-2xl font-display font-bold mb-6 text-foreground">
              {t(cat.en, cat.ar)}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {cat.images.map((image, i) => (
                <div
                  key={i}
                  className="aspect-square bg-card border border-border rounded-lg overflow-hidden hover:border-primary/40 transition-all"
                >
                  <img src={image} alt={`${cat.en} ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mb-16">
          <h2 className="text-2xl font-display font-bold mb-6 text-foreground">
            {t("Reels", "ريلز")}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {reels.map((reel, i) => (
              <div
                key={i}
                className="aspect-square hover:border-primary/40 transition-all"
              >
                <VideoPlayer src={reel.video} title={reel.en} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;
