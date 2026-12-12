"use client";

import { supabase } from "@/lib/supabase";
import { MessageCircleIcon, StarIcon, XIcon } from "lucide-react";
import React, { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-ink/20 bg-page px-3 py-2 text-sm text-ink placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-gold";

const FeedbackButton = () => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleClose = () => {
    setOpen(false);
    if (sent) {
      setSent(false);
      setName("");
      setRating(0);
      setMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (rating === 0 || !message.trim()) {
      setError("Please pick a rating and write a message.");
      return;
    }

    setSending(true);
    const { error } = await supabase.from("feedback").insert({
      name: name.trim() || null,
      rating,
      message: message.trim(),
    });
    setSending(false);

    if (error) {
      setError("Couldn't send your feedback. Please try again.");
      return;
    }

    setSent(true);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Give feedback"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-gold px-4 py-3 font-semibold text-espresso shadow-lg cursor-pointer transition-colors hover:bg-cream"
      >
        <MessageCircleIcon size={20} />
        <span className="hidden sm:inline">Feedback</span>
      </button>

      {open && (
        <div
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-surface p-6 text-ink shadow-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold text-ink">
                {sent ? "Thank you!" : "Share your feedback"}
              </h2>
              <button
                onClick={handleClose}
                aria-label="Close"
                className="cursor-pointer text-ink"
              >
                <XIcon size={22} />
              </button>
            </div>

            {sent ? (
              <div>
                <p className="text-ink/80">
                  Your feedback was sent. We really appreciate it!
                </p>
                <button
                  onClick={handleClose}
                  className="mt-4 w-full rounded-lg bg-gold px-4 py-3 text-sm font-semibold text-espresso cursor-pointer transition-colors hover:bg-cream"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  className={inputClass}
                  placeholder="Your name (optional)"
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      aria-label={`${n} star${n > 1 ? "s" : ""}`}
                      className="cursor-pointer"
                    >
                      <StarIcon
                        size={30}
                        className={
                          n <= rating ? "fill-gold text-gold" : "text-ink/30"
                        }
                      />
                    </button>
                  ))}
                </div>

                <textarea
                  className={inputClass}
                  placeholder="Tell us what you think..."
                  rows={4}
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />

                {error && (
                  <p
                    className="text-sm font-medium text-red-700 dark:text-red-300"
                    role="alert"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full rounded-lg bg-gold px-4 py-3 text-sm font-semibold text-espresso cursor-pointer transition-colors hover:bg-gold disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? "Sending..." : "Send feedback"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FeedbackButton;
