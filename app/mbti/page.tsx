"use client";
import { useState } from "react";
import mbti from "../data/mbti_grade10_11.json";

const PAIRS = [["E", "I"], ["S", "N"], ["T", "F"], ["J", "P"]];

function score(answers) {
  const c = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  mbti.questions.forEach((q) => {
    const i = answers[q.id];
    if (i !== undefined) c[q.options[i].pole]++;
  });

  let code = "";
  const dims = PAIRS.map(([x, y]) => {
    const winner = c[x] > c[y] ? x : y; // در تساوی، قطب دوم
    code += winner;
    return { x, y, cx: c[x], cy: c[y], winner, diff: Math.abs(c[x] - c[y]) };
  });
  return { code, dims };
}

export default function MbtiTest() {
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const total = mbti.questions.length;
  const answered = Object.keys(answers).length;

  if (done) {
    const { code, dims } = score(answers);
    const type = mbti.types[code];

    return (
      <div dir="rtl" style={{ padding: 20 }}>
        <h2>نتیجه: {code} {type && `- ${type.name_fa}`}</h2>
        {dims.map((d) => (
          <p key={d.x}>
            {d.x}: {d.cx} | {d.y}: {d.cy} ← {d.winner} (شدت: {d.diff})
          </p>
        ))}
        {type && (
          <>
            <p>{type.summary_fa}</p>
            <h4>نقاط قوت</h4>
            <ul>
              {type.strengths_fa.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <p><strong>نکته‌ی رشد:</strong> {type.growth_fa}</p>
            <h4>زمینه‌های مناسب</h4>
            <ul>
              {type.career_fields_fa.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </>
        )}
        <button onClick={() => { setAnswers({}); setDone(false); }}>
          شروع دوباره
        </button>
      </div>
    );
  }

  return (
    <div dir="rtl" style={{ padding: 20 }}>
      <h2>{mbti.test_name}</h2>
      <p>{mbti.instructions_fa}</p>

      {mbti.questions.map((q) => (
        <div key={q.id} style={{ marginBottom: 16 }}>
          <strong>{q.id}.</strong>
          {q.options.map((opt, i) => (
            <label key={i} style={{ display: "block", marginTop: 4 }}>
              <input
                type="radio"
                name={`q${q.id}`}
                checked={answers[q.id] === i}
                onChange={() => setAnswers({ ...answers, [q.id]: i })}
              />
              {i === 0 ? " الف) " : " ب) "}
              {opt.text}
            </label>
          ))}
        </div>
      ))}

      <button disabled={answered < total} onClick={() => setDone(true)}>
        {answered < total ? `${total - answered} سوال مانده` : "دیدن نتیجه"}
      </button>
    </div>
  );
}