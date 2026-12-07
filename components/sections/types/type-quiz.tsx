"use client";

import { useState } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { buildTypeById, quiz } from "@/content/types";
import type { BuildTypeId } from "@/content/schema";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckList } from "@/components/ui/check-list";

function scoreAnswers(answers: number[]): BuildTypeId {
  const score: Record<BuildTypeId, number> = { a: 0, b: 0, c: 0 };
  answers.forEach((optIdx, qIdx) => {
    const s = quiz.questions[qIdx].options[optIdx].scores;
    (Object.keys(s) as BuildTypeId[]).forEach((k) => (score[k] += s[k] ?? 0));
  });
  return (["a", "b", "c"] as BuildTypeId[]).reduce(
    (best, k) => (score[k] > score[best] ? k : best),
    "a",
  );
}

/** T-03 타입 선택 도우미: 3문항 → 추천 타입 → /contact?type= 프리필 */
export function TypeQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const total = quiz.questions.length;
  const done = step >= total;

  const result = done ? scoreAnswers(answers) : null;

  const choose = (idx: number) => {
    const next = [...answers, idx];
    setAnswers(next);
    if (next.length === total) trackEvent("type_quiz_complete", { result: scoreAnswers(next) });
  };

  return (
    <div
      className="mx-auto max-w-3xl rounded-block bg-white p-6 shadow-card ring-1 ring-ink-200 sm:p-10"
      aria-live="polite"
    >
      {!done ? (
        <>
          <div className="flex items-center justify-between">
            <span className="text-caption font-bold text-brand-600">
              {quiz.labels.progress(step + 1, total)}
            </span>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setAnswers(answers.slice(0, -1))}
                className="inline-flex items-center gap-1 rounded-button px-2 py-1 text-[0.9375rem] font-semibold text-ink-700 hover:text-brand-600"
              >
                <ArrowLeft aria-hidden="true" size={16} /> {quiz.labels.prev}
              </button>
            )}
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-surface-muted" aria-hidden="true">
            <div
              className="h-full rounded-full bg-brand-500 transition-all"
              style={{ width: `${(step / total) * 100}%` }}
            />
          </div>
          <fieldset className="mt-8">
            <legend className="text-h3 font-bold text-ink-900">
              {quiz.questions[step].question}
            </legend>
            <div className="mt-6 grid gap-3">
              {quiz.questions[step].options.map((o, i) => (
                <button
                  key={o.label}
                  type="button"
                  onClick={() => choose(i)}
                  className={cn(
                    "rounded-button px-5 py-4 text-left text-body-lg font-semibold text-ink-900 ring-1 ring-ink-300 transition-colors",
                    "hover:bg-brand-50 hover:ring-brand-500",
                  )}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </fieldset>
        </>
      ) : (
        result && <QuizResult id={result} onRestart={() => setAnswers([])} />
      )}
    </div>
  );
}

function QuizResult({ id, onRestart }: { id: BuildTypeId; onRestart: () => void }) {
  const t = buildTypeById(id);
  return (
    <div className="text-center">
      <p className="font-semibold text-brand-600">{quiz.labels.resultEyebrow}</p>
      <p className="mt-3">
        <Badge variant="solid">{t.code}</Badge>
      </p>
      <p className="mt-2 text-h2 text-ink-900">{t.name}</p>
      <p className="mt-3 text-body-lg">“{t.headline}”</p>
      <CheckList items={t.benefits} dense className="mx-auto mt-6 max-w-xs text-left" />
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <ButtonLink
          href={`/contact?type=${t.id}`}
          size="lg"
          track={{ location: "types_quiz", label: `퀴즈결과_${t.code}` }}
        >
          {quiz.labels.resultCta}
        </ButtonLink>
        <Button variant="ghost" size="lg" onClick={onRestart}>
          <RotateCcw aria-hidden="true" size={18} /> {quiz.labels.restart}
        </Button>
      </div>
    </div>
  );
}
