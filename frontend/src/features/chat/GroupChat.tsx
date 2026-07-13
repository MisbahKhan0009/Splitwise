import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Paperclip, Smile, Palette, Check } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { currentUser } from "@/data/dummy";
import { formatTime, cn } from "@/lib/utils";
import type { Message } from "@/types";

// ─── Chat Themes ──────────────────────────────────────────────────────────────
type ChatTheme = "default" | "midnight" | "aurora" | "sunset" | "ocean" | "forest" | "rose" | "slate";

const CHAT_THEMES: { id: ChatTheme; label: string; sent: string; bg: string; preview: string }[] = [
  { id: "default", label: "Default", sent: "bg-primary text-primary-foreground", bg: "", preview: "from-indigo-500 to-blue-600" },
  { id: "midnight", label: "Midnight", sent: "bg-gradient-to-br from-indigo-600 to-violet-700 text-white", bg: "bg-gradient-to-b from-indigo-950/20 to-transparent", preview: "from-indigo-600 to-violet-700" },
  { id: "aurora", label: "Aurora", sent: "bg-gradient-to-br from-emerald-500 to-teal-600 text-white", bg: "bg-gradient-to-b from-emerald-950/10 to-transparent", preview: "from-emerald-500 to-teal-600" },
  { id: "sunset", label: "Sunset", sent: "bg-gradient-to-br from-orange-500 to-rose-600 text-white", bg: "bg-gradient-to-b from-orange-950/10 to-transparent", preview: "from-orange-500 to-rose-600" },
  { id: "ocean", label: "Ocean", sent: "bg-gradient-to-br from-cyan-500 to-blue-600 text-white", bg: "bg-gradient-to-b from-cyan-950/10 to-transparent", preview: "from-cyan-500 to-blue-600" },
  { id: "forest", label: "Forest", sent: "bg-gradient-to-br from-green-600 to-emerald-700 text-white", bg: "bg-gradient-to-b from-green-950/10 to-transparent", preview: "from-green-600 to-emerald-700" },
  { id: "rose", label: "Rose", sent: "bg-gradient-to-br from-pink-500 to-rose-600 text-white", bg: "bg-gradient-to-b from-pink-950/10 to-transparent", preview: "from-pink-500 to-rose-600" },
  { id: "slate", label: "Slate", sent: "bg-gradient-to-br from-slate-600 to-zinc-700 text-white", bg: "bg-gradient-to-b from-slate-950/10 to-transparent", preview: "from-slate-600 to-zinc-700" },
];

interface GroupChatProps {
  messages: Message[];
  groupId: string;
}

export function GroupChat({ messages: initialMessages, groupId }: GroupChatProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [chatTheme, setChatTheme] = useState<ChatTheme>(() => {
    return (localStorage.getItem(`chat-theme-${groupId}`) as ChatTheme) ?? "default";
  });
  const [showThemePicker, setShowThemePicker] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const theme = CHAT_THEMES.find((t) => t.id === chatTheme) ?? CHAT_THEMES[0];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleThemeChange = (id: ChatTheme) => {
    setChatTheme(id);
    localStorage.setItem(`chat-theme-${groupId}`, id);
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const newMsg: Message = {
      id: `m-${Date.now()}`,
      groupId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      type: "text",
      content: text,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    setTimeout(() => setTyping(true), 600);
    setTimeout(() => {
      setTyping(false);
      const reply: Message = {
        id: `reply-${Date.now()}`,
        groupId,
        senderId: "u2",
        senderName: "Jamie Chen",
        senderAvatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Jamie",
        type: "text",
        content: getAutoReply(),
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, reply]);
    }, 2200);
  };

  return (
    <div className="flex flex-col h-full relative">
      {/* Theme picker dropdown */}
      <AnimatePresence>
        {showThemePicker && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setShowThemePicker(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute top-2 right-2 z-50 glass-card rounded-2xl p-4 shadow-2xl w-64"
            >
              <div className="flex items-center gap-2 mb-3">
                <Palette className="w-4 h-4 text-muted-foreground" />
                <p className="text-xs font-semibold">Chat Theme</p>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {CHAT_THEMES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      handleThemeChange(t.id);
                      setShowThemePicker(false);
                    }}
                    className={cn(
                      "flex flex-col items-center gap-1 p-2 rounded-xl transition-all",
                      chatTheme === t.id
                        ? "bg-accent ring-2 ring-primary/40"
                        : "hover:bg-accent/60"
                    )}
                    title={t.label}
                  >
                    <div className={cn("w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center", t.preview)}>
                      {chatTheme === t.id && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="text-[9px] text-muted-foreground font-medium">{t.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Messages area */}
      <div className={cn("flex-1 overflow-y-auto px-5 py-4 space-y-2.5 scrollbar-hide", theme.bg)}>
        {messages.map((msg, i) => {
          if (msg.type === "system") {
            return (
              <div key={msg.id} className="flex justify-center py-1.5">
                <span className="text-[10px] text-muted-foreground/70 bg-muted/40 rounded-full px-3 py-1 border border-border/30">
                  {msg.content}
                </span>
              </div>
            );
          }

          const isMe = msg.senderId === currentUser.id;
          const prevMsg = messages[i - 1];
          const showAvatar =
            !isMe &&
            (prevMsg?.senderId !== msg.senderId || prevMsg?.type === "system");
          const showName = showAvatar;

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.15 }}
              className={cn(
                "flex items-end gap-2",
                isMe ? "flex-row-reverse" : "flex-row"
              )}
            >
              {!isMe && (
                <div className="w-7 flex-shrink-0">
                  {showAvatar && (
                    <Avatar name={msg.senderName} src={msg.senderAvatar} size="xs" />
                  )}
                </div>
              )}

              <div
                className={cn(
                  "max-w-[65%] flex flex-col",
                  isMe ? "items-end" : "items-start"
                )}
              >
                {showName && !isMe && (
                  <span className="text-[10px] text-muted-foreground px-2 mb-0.5 font-medium">
                    {msg.senderName}
                  </span>
                )}
                <div
                  className={cn(
                    "px-3.5 py-2 text-[13px] leading-relaxed shadow-sm",
                    isMe
                      ? cn(theme.sent, "rounded-2xl rounded-br-md")
                      : "glass-card rounded-2xl rounded-bl-md"
                  )}
                >
                  {msg.content}
                </div>
                <span className="text-[9px] text-muted-foreground/60 px-2 mt-0.5">
                  {formatTime(msg.createdAt)}
                </span>
              </div>
            </motion.div>
          );
        })}

        {/* Typing indicator */}
        <AnimatePresence>
          {typing && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="flex items-end gap-2"
            >
              <Avatar
                name="Jamie Chen"
                src="https://api.dicebear.com/9.x/avataaars/svg?seed=Jamie"
                size="xs"
              />
              <div className="glass-card rounded-2xl rounded-bl-md px-4 py-2.5">
                <div className="flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="px-4 py-3 border-t border-border/30 glass flex-shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            className="w-9 h-9 rounded-xl hover:bg-accent/60 flex items-center justify-center text-muted-foreground transition-colors flex-shrink-0"
            aria-label="Attach file"
          >
            <Paperclip className="w-4 h-4" />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 h-9 px-4 rounded-xl bg-muted/40 border border-border/40 text-sm outline-none focus:ring-2 focus:ring-ring/50 placeholder:text-muted-foreground/60"
            aria-label="Message input"
          />
          <button
            type="button"
            className="w-9 h-9 rounded-xl hover:bg-accent/60 flex items-center justify-center text-muted-foreground transition-colors flex-shrink-0"
            aria-label="Emoji"
          >
            <Smile className="w-4 h-4" />
          </button>
          {/* Theme picker button */}
          <button
            type="button"
            onClick={() => setShowThemePicker((v) => !v)}
            className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center transition-colors flex-shrink-0",
              showThemePicker
                ? "bg-primary/15 text-primary"
                : "hover:bg-accent/60 text-muted-foreground"
            )}
            aria-label="Change chat theme"
            title="Chat theme"
          >
            <Palette className="w-4 h-4" />
          </button>
          <button
            type="submit"
            disabled={!input.trim()}
            className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center transition-all flex-shrink-0",
              input.trim()
                ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                : "bg-muted text-muted-foreground"
            )}
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function getAutoReply(): string {
  const replies = [
    "Sounds good to me!",
    "Sure, I'll add that expense later.",
    "Can we settle up this weekend?",
    "Thanks for keeping track of everything!",
    "That works perfectly.",
    "I'll transfer my share by Friday.",
    "Agreed!",
    "Let me check and get back to you.",
    "Perfect, noted down.",
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}
