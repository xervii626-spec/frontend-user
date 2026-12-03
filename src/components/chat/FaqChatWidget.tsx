"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAppSelector } from "@/store/hooks";
import {
  useAskFaqMutation,
  useClearChatMutation,
  useGetChatThreadQuery,
  useGetFaqsQuery,
  type ChatMessage,
  type FaqItem,
} from "@/store/api/chatApi";

type PanelPhase = "closed" | "opening" | "open" | "closing";

type LocalMessage = ChatMessage & {
  /** Bot messages with this flag type out letter-by-letter */
  animate?: boolean;
};

const CLOSE_MS = 520;
const TYPING_MS = 1000;
const TYPE_CHAR_MS = 22;
/** Pause after answer finishes before showing FAQ chips again */
const MORE_ASKS_DELAY_MS = 800;

/** Asked (user) — light cream avatar */
function UserBubbleIcon() {
  return (
    <span
      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e8c547]/55 bg-[#f5efe0] text-[#b8922a] shadow-[0_0_8px_rgba(245,239,224,0.35)]"
      aria-hidden
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <circle cx="12" cy="8" r="3.6" />
        <path d="M5.2 18.8c1.5-3.1 3.9-4.6 6.8-4.6s5.3 1.5 6.8 4.6c.2.4 0 .9-.5.9H5.7c-.5 0-.7-.5-.5-.9Z" />
      </svg>
    </span>
  );
}

function BotBubbleIcon() {
  return (
    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e7cf8f] bg-white shadow-[0_2px_8px_rgba(138,100,16,0.18)]">
      <Image
        src="/brand/sd-logo-gold.png"
        alt=""
        width={28}
        height={28}
        className="h-full w-full object-contain p-[3px]"
      />
    </span>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12.5 10 17.5 19 7"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TypingDots() {
  return (
    <div className="flex min-w-0 items-start gap-2">
      <BotBubbleIcon />
      <div className="min-w-0 rounded-2xl border border-[#e7cf8f] bg-white px-3.5 py-2.5 shadow-[0_2px_8px_rgba(138,100,16,0.10)]">
        <div
          className="sd-faq-typing flex items-center gap-1.5"
          aria-label="Support is typing"
        >
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

function TypewriterBody({
  text,
  animate,
  onDone,
}: {
  text: string;
  animate?: boolean;
  onDone?: () => void;
}) {
  const [shown, setShown] = useState(animate ? "" : text);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!animate) {
      setShown(text);
      return;
    }
    doneRef.current = false;
    if (!text.length) {
      setShown("");
      doneRef.current = true;
      onDoneRef.current?.();
      return;
    }
    setShown("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(id);
        if (!doneRef.current) {
          doneRef.current = true;
          onDoneRef.current?.();
        }
      }
    }, TYPE_CHAR_MS);
    return () => window.clearInterval(id);
  }, [text, animate]);

  return (
    <span className="sd-faq-bubble block">
      {shown}
      {animate && shown.length < text.length ? (
        <span className="sd-faq-caret ml-0.5 inline-block h-[0.9em] w-[2px] align-[-0.1em] bg-[#c49a2a]" />
      ) : null}
    </span>
  );
}

export function FaqChatWidget() {
  const accessToken = useAppSelector((s) => s.auth.accessToken);
  const [phase, setPhase] = useState<PanelPhase>("closed");
  /** Launcher stays hidden until the player scrolls down a little */
  const [scrolledDown, setScrolledDown] = useState(false);
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [faqsReady, setFaqsReady] = useState(false);
  const [faqWave, setFaqWave] = useState(0);
  /** Hide FAQ chips until after-answer delay completes */
  const [holdingAsks, setHoldingAsks] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | null>(null);
  const moreAsksTimer = useRef<number | null>(null);
  const seededRef = useRef(false);

  const isOpen = phase === "opening" || phase === "open";
  const showPanel = phase !== "closed";
  /** True while a bot answer is still letter-typing */
  const answering = messages.some((m) => m.animate);
  /** FAQ list only after answer + 1.5s wait */
  const showAsks = !typing && !answering && !holdingAsks;

  function clearMoreAsksTimer() {
    if (moreAsksTimer.current) {
      window.clearTimeout(moreAsksTimer.current);
      moreAsksTimer.current = null;
    }
  }

  function revealAsksAfterDelay() {
    clearMoreAsksTimer();
    setHoldingAsks(true);
    moreAsksTimer.current = window.setTimeout(() => {
      setHoldingAsks(false);
      setFaqWave((n) => n + 1);
      moreAsksTimer.current = null;
    }, MORE_ASKS_DELAY_MS);
  }

  const { data: faqsData } = useGetFaqsQuery(undefined, {
    skip: !accessToken,
  });
  const { data: thread } = useGetChatThreadQuery(undefined, {
    skip: !accessToken || !showPanel,
  });
  const [askFaq, { isLoading }] = useAskFaqMutation();
  const [clearChat, { isLoading: clearing }] = useClearChatMutation();

  const askedFaqIds = useMemo(() => {
    const ids = new Set<number>();
    for (const m of messages) {
      if (m.role === "user" && m.faqId != null) ids.add(m.faqId);
    }
    return ids;
  }, [messages]);

  useEffect(() => {
    if (!thread?.items || seededRef.current) return;
    seededRef.current = true;
    setMessages(thread.items.map((m) => ({ ...m, animate: false })));
  }, [thread?.items]);

  useEffect(() => {
    if (!isOpen || !showAsks) {
      if (!isOpen) setFaqsReady(false);
      return;
    }
    setFaqsReady(false);
    const t = window.setTimeout(() => setFaqsReady(true), 120);
    return () => window.clearTimeout(t);
  }, [isOpen, showAsks, faqWave]);

  useEffect(() => {
    if (!showPanel) return;
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [showPanel, messages.length, typing, showAsks, faqWave]);

  useEffect(() => {
    const onScroll = () => setScrolledDown(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
      clearMoreAsksTimer();
    };
  }, []);

  if (!accessToken) return null;

  function openPanel() {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setPhase("opening");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setPhase("open"));
    });
  }

  function closePanel() {
    setPhase("closing");
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setPhase("closed");
      closeTimer.current = null;
    }, CLOSE_MS);
  }

  function togglePanel() {
    if (phase === "open" || phase === "opening") closePanel();
    else openPanel();
  }

  async function onClearChat() {
    if (clearing || typing || isLoading || answering || holdingAsks) return;
    try {
      clearMoreAsksTimer();
      await clearChat().unwrap();
      seededRef.current = true;
      setMessages([]);
      setTyping(false);
      setHoldingAsks(false);
      setFaqWave((n) => n + 1);
    } catch {
      // keep current if clear fails
    }
  }

  async function onPick(faq: FaqItem) {
    if (typing || isLoading || answering || holdingAsks) return;

    clearMoreAsksTimer();
    setHoldingAsks(false);

    const tempId = -Date.now();
    const optimistic: LocalMessage = {
      id: tempId,
      role: "user",
      kind: "faq",
      faqId: faq.id,
      body: faq.question,
      createdAt: new Date().toISOString(),
      animate: false,
    };
    // Keep full history — append, do not replace
    setMessages((prev) => [...prev, optimistic]);
    setTyping(true);

    const started = Date.now();
    try {
      const res = await askFaq({ faqId: faq.id }).unwrap();
      const wait = Math.max(0, TYPING_MS - (Date.now() - started));
      await new Promise((r) => window.setTimeout(r, wait));
      setTyping(false);

      const newBot = res.messages.some(
        (m) => m.role === "bot" || m.role === "agent",
      );
      setMessages((prev) => {
        const withoutTemp = prev.filter((m) => m.id !== tempId);
        const ids = new Set(withoutTemp.map((m) => m.id));
        const next = [...withoutTemp];
        for (const m of res.messages) {
          if (ids.has(m.id)) continue;
          next.push({
            ...m,
            animate: m.role === "bot" || m.role === "agent",
          });
        }
        return next;
      });
      // No bot typing → still wait 1.5s before more asks
      if (!newBot) revealAsksAfterDelay();
    } catch {
      setTyping(false);
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      setHoldingAsks(false);
      setFaqWave((n) => n + 1);
    }
  }

  const faqs = faqsData?.items ?? [];
  const busy = typing || isLoading || answering || holdingAsks;

  return (
    <div className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-50 flex flex-col items-end gap-3">
      {showPanel ? (
        <div
          className={`sd-faq-panel pointer-events-auto flex h-[min(520px,72dvh)] w-[min(360px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[22px] border border-[#e7cf8f] bg-[#fffdf6] shadow-[0_18px_50px_rgba(43,29,8,0.35)] ${
            phase === "open" || phase === "opening"
              ? phase === "open"
                ? "sd-faq-panel--open"
                : "sd-faq-panel--opening"
              : "sd-faq-panel--closing"
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#f0e2bc] bg-white px-3.5 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e7cf8f] bg-white shadow-[0_2px_8px_rgba(138,100,16,0.18)]">
                <Image
                  src="/brand/sd-logo-gold.png"
                  alt="Shwe Dunn"
                  width={36}
                  height={36}
                  className="h-full w-full object-contain p-[3px]"
                />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#1f9d55]" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.78rem] font-extrabold tracking-[0.12em] text-[#8a6410]">
                  SUPPORT
                </p>
                <p className="text-[0.65rem] text-[#9a8a68]">Shwe Dunn Help</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={onClearChat}
                disabled={clearing || busy || messages.length === 0}
                className="rounded-full border border-[#d9b64f] bg-white px-2.5 py-1 text-[0.7rem] font-semibold text-[#8a6410] transition hover:border-[#c49a2a] hover:bg-[#fdf3d7] disabled:opacity-40"
              >
                {clearing ? "…" : "CLEAR"}
              </button>
              <button
                type="button"
                onClick={closePanel}
                className="rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-3 py-1 text-[0.7rem] font-extrabold text-[#2b1d08] shadow-[0_3px_10px_rgba(196,154,42,0.35)] transition hover:brightness-105"
              >
                CLOSE
              </button>
            </div>
          </div>

          <div className="sd-faq-scroll min-h-0 flex-1 space-y-3 px-3 py-3">
            {messages.map((m) => {
              const isUser = m.role === "user";
              return (
                <div
                  key={m.id}
                  className={`sd-faq-msg-in flex min-w-0 items-start gap-2 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser ? <BotBubbleIcon /> : null}
                  <div
                    className={`sd-faq-bubble max-w-[min(82%,14.5rem)] rounded-2xl px-3 py-2 text-[0.82rem] leading-snug ${
                      isUser
                        ? "bg-[#f2dfae] text-[#2b1d08]"
                        : "border border-[#e7cf8f] bg-white text-[#2b1d08] shadow-[0_2px_8px_rgba(138,100,16,0.08)]"
                    }`}
                  >
                    {isUser ? (
                      <span className="sd-faq-bubble block">{m.body}</span>
                    ) : (
                      <TypewriterBody
                        text={m.body}
                        animate={m.animate}
                        onDone={() => {
                          setMessages((prev) =>
                            prev.map((x) =>
                              x.id === m.id ? { ...x, animate: false } : x,
                            ),
                          );
                          // Wait 1.5s after full answer, then show more asks
                          revealAsksAfterDelay();
                          bottomRef.current?.scrollIntoView({
                            behavior: "smooth",
                          });
                        }}
                      />
                    )}
                  </div>
                  {isUser ? <UserBubbleIcon /> : null}
                </div>
              );
            })}

            {typing ? <TypingDots /> : null}

            {/* FAQ list always under history — asked ones show ✓ */}
            {showAsks ? (
              <div key={`faq-wave-${faqWave}`} className="sd-faq-msg-in space-y-2">
                <div className="flex min-w-0 items-start gap-2">
                  <BotBubbleIcon />
                  <div className="sd-faq-bubble max-w-[min(90%,16rem)] rounded-2xl border border-[#e7cf8f] bg-white px-3 py-2 text-[0.8rem] leading-snug text-[#6f6046] shadow-[0_2px_8px_rgba(138,100,16,0.08)]">
                    {messages.length === 0
                      ? "Pick a question to get an answer."
                      : "Ask another question?"}
                  </div>
                </div>
                <div className="ml-9 flex flex-col gap-1.5">
                  {faqs.length === 0 ? (
                    <p className="text-[0.75rem] text-[#9a8a68]">No FAQs yet.</p>
                  ) : (
                    faqs.map((faq, i) => {
                      const asked = askedFaqIds.has(faq.id);
                      return (
                        <button
                          key={faq.id}
                          type="button"
                          disabled={busy}
                          onClick={() => onPick(faq)}
                          style={{
                            animationDelay: faqsReady ? `${i * 55}ms` : "0ms",
                          }}
                          className={`sd-faq-chip flex min-w-0 items-start gap-2 rounded-lg border px-3 py-2 text-left text-[0.78rem] transition disabled:opacity-50 ${
                            asked
                              ? "border-[#1f9d55]/40 bg-[#eefaf2] text-[#6f6046] hover:border-[#1f9d55]/70"
                              : "border-[#e7cf8f] bg-white text-[#2b1d08] hover:border-[#c49a2a]"
                          } ${faqsReady ? "sd-faq-chip--in" : "opacity-0"}`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[0.65rem] ${
                              asked
                                ? "border-[#1f9d55]/60 bg-[#1f9d55]/10 text-[#1f9d55]"
                                : "border-[#d9b64f] text-[#a67c1a]"
                            }`}
                            aria-hidden
                          >
                            {asked ? <CheckIcon /> : "?"}
                          </span>
                          <span className="sd-faq-bubble min-w-0 flex-1">
                            {faq.question}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            ) : null}

            <div ref={bottomRef} />
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={togglePanel}
        className={`sd-faq-launcher group flex items-center gap-2.5 rounded-full border border-[#e7cf8f] bg-white py-2 pl-2 pr-4 text-left shadow-[0_10px_30px_rgba(43,29,8,0.28)] transition-all duration-700 ease-out hover:border-[#c49a2a] hover:shadow-[0_12px_34px_rgba(138,100,16,0.30)] ${
          isOpen ? "sd-faq-launcher--open" : ""
        } ${
          // Hidden at the top of the page; drifts in slowly after scrolling
          scrolledDown || isOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-6 scale-90 opacity-0"
        }`}
        aria-label={isOpen ? "Close support chat" : "Open support chat"}
        aria-expanded={isOpen}
      >
        <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#e7cf8f] bg-white shadow-[0_2px_10px_rgba(138,100,16,0.22)]">
          <Image
            src="/brand/sd-logo-gold.png"
            alt=""
            width={44}
            height={44}
            className="h-full w-full object-contain p-1"
          />
          <span className="absolute bottom-0.5 right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#1f9d55]" />
        </span>
        <span className="min-w-0">
          <span className="block text-[0.72rem] font-extrabold tracking-[0.14em] text-[#8a6410]">
            SUPPORT
          </span>
          <span className="block text-[0.62rem] text-[#9a8a68]">
            {isOpen ? "Tap to close" : "Ask a question"}
          </span>
        </span>
        <span
          className={`ml-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#f7ead0] text-[#a67c1a] transition-transform duration-500 ${
            isOpen ? "rotate-45" : ""
          }`}
          aria-hidden
        >
          {isOpen ? (
            <span className="text-lg leading-none">×</span>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 6.5h16v9.5H9l-4 3v-3H4V6.5Z" />
            </svg>
          )}
        </span>
      </button>
    </div>
  );
}
