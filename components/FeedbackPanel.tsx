"use client";

import { supabase } from "@/lib/supabase";
import { StarIcon } from "lucide-react";
import { useEffect, useState } from "react";

type FeedbackRow = {
  id: number;
  created_at: string;
  name: string | null;
  rating: number;
  message: string;
};

const FeedbackPanel = () => {
  const [feedback, setFeedback] = useState<FeedbackRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const loadFeedback = async () => {
      const { data, error } = await supabase
        .from("feedback")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setLoadError(error.message);
        setLoading(false);
        return;
      }

      setFeedback(data ?? []);
      setLoading(false);
    };

    void loadFeedback();
  }, []);

  if (loading) {
    return (
      <div className="flex h-60 items-center justify-center">
        <div className="h-16 w-16 rounded-full border-t-espresso border-4 animate-spin border-l-cream border-b-cream border-r-cream" />
      </div>
    );
  }

  const average =
    feedback.length > 0
      ? feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length
      : 0;

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h2 className="font-heading text-3xl font-bold text-espresso md:text-4xl">
          Feedback
        </h2>
        <div className="flex items-center gap-3">
          {feedback.length > 0 && (
            <p className="rounded-full bg-espresso px-4 py-2 text-sm font-semibold text-cream">
              ⭐ {average.toFixed(1)} avg
            </p>
          )}
          <p className="rounded-full bg-gold px-4 py-2 text-sm font-semibold">
            {feedback.length} {feedback.length === 1 ? "review" : "reviews"}
          </p>
        </div>
      </div>

      {loadError ? (
        <p className="rounded-2xl bg-cream p-6 text-red-700" role="alert">
          Couldn&apos;t load feedback: {loadError}
        </p>
      ) : feedback.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-espresso/20 bg-cream p-10 text-center">
          <p className="font-heading text-xl font-semibold">No feedback yet</p>
          <p className="mt-1 text-sm text-espresso/70">
            Customer feedback will appear here.
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {feedback.map((f) => (
            <article
              key={f.id}
              className="flex flex-col rounded-2xl border border-gold/20 bg-espresso p-5 text-cream shadow-lg shadow-espresso/20"
            >
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <StarIcon
                    key={n}
                    size={20}
                    className={
                      n <= f.rating ? "fill-gold text-gold" : "text-cream/30"
                    }
                  />
                ))}
              </div>

              <p className="mt-3 flex-1 whitespace-pre-wrap text-cream/90">
                {f.message}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-cream/15 pt-3 text-sm text-cream/70">
                <span className="truncate font-semibold text-cream">
                  {f.name || "Anonymous"}
                </span>
                <span className="shrink-0">
                  {new Date(f.created_at).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
};

export default FeedbackPanel;
