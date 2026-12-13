import { useEffect, useRef, useState } from "react";
import { MessageCircle, Pause, Play, X } from "lucide-react";
import { openMiamiDeskChat } from "../lib/miamiDeskChat";

const FILM = "/videos/homesprofessional-flagship-en-v1.mp4";
const CAPTIONS = "/videos/homesprofessional-flagship-en-v1.vtt";
const LOOP = "/videos/homesprofessional-hero-loop-v1.mp4";
const POSTER = "/images/homesprofessional-hero-poster-v1.webp";
const FILM_TITLE = "Who’s behind the sale of your home?";

type ConnectionInfo = { saveData?: boolean; effectiveType?: string };
type NavigatorWithConnection = Navigator & { connection?: ConnectionInfo };

export function HomeHeroMotion() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(true);
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof document === "undefined" || typeof window.matchMedia !== "function") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const allow = () => {
      const connection = (navigator as NavigatorWithConnection).connection;
      setEnabled(!reduced.matches && !connection?.saveData &&
        !/^(slow-)?2g$/.test(connection?.effectiveType ?? ""));
    };
    let timer: number | undefined;
    const queue = () => { timer = window.setTimeout(allow, 250); };
    if (document.readyState === "complete") queue();
    else window.addEventListener("load", queue, { once: true });
    reduced.addEventListener?.("change", allow);
    return () => {
      window.removeEventListener("load", queue);
      reduced.removeEventListener?.("change", allow);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      return;
    }
    const video = player.current;
    if (!video || typeof IntersectionObserver === "undefined") return;
    let resumeWhenVisible = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !video.paused) {
        resumeWhenVisible = true;
        video.pause();
      } else if (entry.isIntersecting && resumeWhenVisible) {
        resumeWhenVisible = false;
        void video.play().catch(() => undefined);
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [enabled]);

  const toggleMotion = () => {
    const video = player.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => undefined);
    else video.pause();
  };

  return (
    <>
      <img className="hp-flagship-poster" src={POSTER} width="960" height="540" alt="" fetchPriority="high" />
      {enabled && (
        <video ref={player} src={LOOP} aria-hidden="true"
          className={visible ? "hp-flagship-loop is-visible" : "hp-flagship-loop"}
          preload="none" autoPlay muted loop playsInline
          onPlaying={() => { setVisible(true); setPaused(false); }}
          onPause={() => setPaused(true)}
          onError={() => { setVisible(false); setEnabled(false); }}
        />
      )}
      <span className="hp-flagship-disclosure">AI illustration · Not a property listing</span>
      {enabled && visible && (
        <button type="button" className="hp-flagship-motion" onClick={toggleMotion}
          aria-label={paused ? "Play hero background motion" : "Pause hero background motion"}>
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          {paused ? "Play motion" : "Pause motion"}
        </button>
      )}
    </>
  );
}

export function HomeFlagshipFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const handoffToChat = useRef(false);
  const [showVideo, setShowVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  function openFilm() {
    const element = dialog.current;
    if (!element || element.open) return;
    if (typeof element.showModal !== "function") {
      window.location.assign(FILM);
      return;
    }
    handoffToChat.current = false;
    setVideoFailed(false);
    element.showModal();
    setShowVideo(true);
  }

  function afterClose() {
    setShowVideo(false);
    if (!handoffToChat.current) trigger.current?.focus();
  }

  function openChat() {
    handoffToChat.current = true;
    dialog.current?.close();
    trigger.current?.focus();
    openMiamiDeskChat();
  }

  return (
    <>
      <button ref={trigger} className="hp-flagship-trigger" type="button" onClick={openFilm}
        aria-haspopup="dialog">
        <Play size={17} aria-hidden="true" />
        <span>{FILM_TITLE}</span>
      </button>
      <dialog ref={dialog} className="hp-flagship-dialog" onClose={afterClose} aria-labelledby="homepage-flagship-title">
        <div className="hp-flagship-dialog-heading">
          <h2 id="homepage-flagship-title">{FILM_TITLE}</h2>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close film">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {showVideo && (
          <video className="hp-flagship-player" src={FILM} poster={POSTER} controls autoPlay playsInline
            aria-label="HomesProfessional seller film" preload="none" onError={() => setVideoFailed(true)}>
            <track kind="captions" src={CAPTIONS} srcLang="en" label="English" />
          </video>
        )}
        {videoFailed && <p role="status">Trouble playing the film? <a href={FILM}>Open the video directly</a>.</p>}
        <div className="hp-flagship-chat-row">
          <button type="button" className="hp-flagship-chat" onClick={openChat}>
            <MessageCircle size={17} aria-hidden="true" /> Chat with Miami Desk
          </button>
          <span>AI assistant, not a licensed agent.</span>
        </div>
      </dialog>
    </>
  );
}
