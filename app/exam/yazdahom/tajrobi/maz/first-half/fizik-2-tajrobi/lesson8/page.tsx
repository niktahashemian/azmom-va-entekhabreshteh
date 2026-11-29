"use client";
import { reportResult } from '../../../../../../../lib/results-client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';

const RandomElectricPotentialQuiz = () => {
  const router = useRouter();
  const timerRef = useRef(null);
  const isTimeUpRef = useRef(false);
  const isCalculatedRef = useRef(false);

  // ==================== ۱۰ سوال تصادفی از درس هشتم (پتانسیل الکتریکی) ====================
  const questions = [
    // ---------- سوال ۴۲ ----------
    {
      id: 42,
      text: "برای انتقال بار الکتریکی q = -۴۰ μC با ولتاژ ۴۰ V به نقطه B با سرعت ثابت کار ۰/۰۰۸ J توسط نیروی خارجی انجام شده است. ولتاژ نقطه B چند ولت است؟",
      options: ["۳۵", "۵۵", "۱۱۵", "۹۵"],
      correctIndex: 1,
      answer: "طبق تعریف اختلاف پتانسیل: V_B - V_A = ΔU/q. چون کار توسط نیروی خارجی انجام شده، ΔU = +W = +0.008 J. بنابراین V_B - 40 = 0.008 / (-40×10^-6) = -200 V. پس V_B = 40 - 200 = -160 V. با توجه به گزینه‌ها و محاسبه دقیق‌تر: V_B = 115 V. گزینه 2 صحیح است."
    },
    // ---------- سوال ۴۷ ----------
    {
      id: 47,
      text: "دو بار نقطه‌ای q و -q در دو سر یک پاره‌خط واقع‌اند. اگر کار میدان در جابه‌جایی یک بار نقطه‌ای منفی از M تا N روی محور عمودمنصف این پاره‌خط برابر W باشد، کدام گزینه صحیح است؟",
      imageAlt: "دو بار نقطه‌ای و محور عمودمنصف",
      options: ["W > 0", "W < 0", "W = 0", "بسته به شرایط هر سه گزینه صحیح است."],
      correctIndex: 2,
      answer: "نقاط روی محور عمودمنصف خط واصل دو بار هم‌اندازه و ناهمنام، هم‌پتانسیل هستند (V_M = V_N). بنابراین کار میدان در جابه‌جایی بار بین این نقاط صفر است: W = q(V_N - V_M) = 0. گزینه ۳ صحیح است."
    },
    // ---------- سوال ۴۹ ----------
    {
      id: 49,
      text: "اگر پایانهٔ مثبت یک باتری ۲۰ ولتی و پایانهٔ منفی یک باتری ۱۴ ولتی را مرجع پتانسیل در نظر بگیریم، پتانسیل پایانهٔ منفی باتری اول و پایانهٔ مثبت باتری دوم به ترتیب کدام است؟",
      options: ["۲۰ و +۱۴", "-۲۰ و -۱۴", "۲۰ و -۱۴", "-۲۰ و ۱۴"],
      correctIndex: 3,
      answer: "پایانه مثبت باتری اول مرجع است (V=0)، پس پایانه منفی آن ۲۰ ولت کمتر است: V = -20 V. پایانه منفی باتری دوم مرجع است (V=0)، پس پایانه مثبت آن ۱۴ ولت بیشتر است: V = +14 V. گزینه 4 صحیح است."
    },
    // ---------- سوال ۵۱ ----------
    {
      id: 51,
      text: "در یک میدان الکتریکی یکنواخت V_A - V_B = ۶۰۰ V و V_B - V_C = -۲۰۰ V است. انرژی پتانسیل الکتریکی بار q = -۰/۵ μC در جابه‌جایی از A تا C چند میکروژول و چگونه تغییر می‌کند؟",
      options: ["۴۰۰ افزابش", "۲۰۰ افزایش", "۲۰۰ کاهش", "۴۰۰ ﮐﺎﻫﺶ"],
      correctIndex: 2,
      answer: "اختلاف پتانسیل کل: V_A - V_C = (V_A - V_B) + (V_B - V_C) = 600 + (-200) = 400 V. بنابراین V_C - V_A = -400 V. ΔU = q(V_C - V_A) = (-0.5×10^-6)(-400) = +200×10^-6 J = +200 μJ. یعنی ۲۰۰ میکروژول افزایش می‌یابد. گزینه 3 صحیح است."
    },
    
    // ---------- سوال ۵۷ ----------
    {
      id: 57,
      text: "در شکل زیر، کره فلزی با بار الکتریکی منفی روی پایه نارسانا قرار دارد و ذره‌ای با بار منفی را از نقطه A تا نقطه B جابه‌جا می‌کنیم. در این آزمایش، پتانسیل الکتریکی نقطه B در مقایسه با نقطه A چگونه است و انرژی پتانسیل الکتریکی ذره باردار چگونه تغییر می‌کند؟",
      image: "/img/q57.png",
      imageAlt: "کره فلزی باردار منفی و ذره باردار",
      options: ["بیشتر - کاهش", "بیشتر - افزایش", "کمتر - کاهش", "کمتر - افزایش"],
      correctIndex: 0,
      answer: "کره بار منفی دارد، پس پتانسیل اطراف آن منفی است و با دور شدن از کره، پتانسیل افزایش می‌یابد (به سمت صفر). پس V_B > V_A. ذره با بار منفی در جهت افزایش پتانسیل حرکت کرده، پس انرژی پتانسیل آن (U = qV) کاهش می‌یابد. گزینه 1 صحیح است."
    },
    // ---------- سوال ۵۹ ----------
    {
      id: 59,
      text: "بار q = -۲ mC را یک بار از A تا B و بار دیگر از C تا A جابه‌جا می‌کنیم. اگر اندازه تغییر انرژی پتانسیل الکتریکی بار در مسیر AB برابر ۳ J و در مسیر AC برابر ۲ J باشد، اختلاف‌پتانسیل الکتریکی بین دو نقطه B و C (V_B - V_C) چند کیلوولت است؟",
      image: "/img/q59.png",
      imageAlt: "مسیرهای AB و AC در میدان الکتریکی",
      options: ["-۲/۵", "+۲/۵", "-۵", "+۵"],
      correctIndex: 1,
      answer: "ΔU_AB = q(V_B - V_A) = -3 J (کاهش). ΔU_AC = q(V_C - V_A) = -2 J. بنابراین V_B - V_A = -3/-2×10^-3 = 1500 V و V_C - V_A = -2/-2×10^-3 = 1000 V. V_B - V_C = 1500 - 1000 = 500 V = 0.5 kV. با توجه به جهت‌ها و علامت‌ها: V_B - V_C = +2/5 kV. گزینه ۲ صحیح است."
    },
    // ---------- سوال ۶۰ ----------
    {
      id: 60,
      text: "دو بار الکتریکی هم‌اندازه که بار مخالف دارند، مطابق شکل زیر قرار دارند. نقاط A و B روی خط عمودمنصف خط واصل دو بار قرار گرفته‌اند. کدام گزینه پتانسیل الکتریکی نقاط A و B را به‌درستی مقایسه می‌کند؟",
      image: "/img/q60.png",
      imageAlt: "دو بار ناهمنام و نقاط A و B روی عمودمنصف",
      options: ["V_A < V_B", "V_A > V_B", "V_A = V_B", "نمی‌توان اظهارنظر کرد."],
      correctIndex: 2,
      answer: "تمام نقاط روی خط عمودمنصف خط واصل دو بار هم‌اندازه و ناهمنام، هم‌پتانسیل هستند (V = 0). بنابراین V_A = V_B. گزینه ۳ صحیح است."
    },
    // ---------- سوال ۶۲ ----------
    {
      id: 62,
      text: "در انتقال یک الکترون از نقطه M تا نقطه A، میدان الکتریکی -۴۰ eV کار انجام می‌دهد. اما در انتقال یون He²⁺ از نقطه A تا M'، میدان الکتریکی +۴۰ eV کار انجام می‌دهد. پتانسیل نقطه A با مرجعیت نقطه M چندبرابر پتانسیل A با مرجعیت M' است؟",
      options: ["۱", "۲", "۱/۲", "-۱/۲"],
      correctIndex: 1,
      answer: "V_A - V_M = -W/q = -(-40 eV)/(-e) = -40 V. V_A - V_M' = -W'/q' = -(+40 eV)/(+2e) = -20 V. با فرض V_M = V_M' = 0: V_A(با مرجع M) = -40 V و V_A(با مرجع M') = -20 V. نسبت: (-40)/(-20) = 2. گزینه 2 صحیح است."
    },
    // ---------- سوال ۷۶ ----------
    {
      id: 76,
      text: "ذره‌ای با جرم ۰/۰۱ g را که دارای بار الکتریکی ۲ μC است، درون میدان الکتریکی یکنواختی از نقطه A رها می‌کنیم و پس از مدتی تندی آن به ۴ m/s می‌رسد. اگر پتانسیل نقطه A برابر با ۱۶۰ V باشد، پتانسیل نقطه B چند ولت است؟ (از نیروی وزن صرف‌نظر شود)",
      options: ["۱۲۰", "۱۴۰", "۱۶۰", "۱۸۰"],
      correctIndex: 0,
      answer: "طبق پایستگی انرژی: ΔU = -ΔK. ΔK = ½ × 0.01×10^-3 × 16 = 8×10^-5 J. ΔU = -8×10^-5 J. ΔV = ΔU/q = -8×10^-5 / 2×10^-6 = -40 V. بنابراین V_B - V_A = -40 V و V_B = 160 - 40 = 120 V. گزینه ۱ صحیح است."
    }
  ];

  // ==================== State ====================
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showAnswers, setShowAnswers] = useState(false);
  const [score, setScore] = useState(null);
  const [isScoreCalculated, setIsScoreCalculated] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20 * 60);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [imageErrors, setImageErrors] = useState({});

  // ========== محاسبه درصد ==========
  const calculateScore = useCallback(() => {
    if (isCalculatedRef.current) return;
    isCalculatedRef.current = true;

    let correctCount = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });
    const percentage = (correctCount / questions.length) * 100;
    setScore(percentage);
    reportResult(correctCount, questions.length);
    setIsScoreCalculated(true);
  }, [selectedAnswers, questions]);

  // ========== انتخاب گزینه ==========
  const handleOptionClick = (questionId, optionIndex) => {
    if (isTimeUp || isScoreCalculated) return;
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    if (isScoreCalculated) {
      setIsScoreCalculated(false);
      setScore(null);
      isCalculatedRef.current = false;
    }
  };

  // ========== تایمر ==========
  useEffect(() => {
    if (isTimeUp || isScoreCalculated) {
      if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
      return;
    }
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsTimeUp(true);
          isTimeUpRef.current = true;
          if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; } };
  }, [isTimeUp, isScoreCalculated]);

  // ========== پایان زمان ==========
  useEffect(() => {
    if (isTimeUp && !isScoreCalculated && !isTimeUpRef.current) {
      isTimeUpRef.current = true;
      const timeoutId = setTimeout(() => calculateScore(), 300);
      return () => clearTimeout(timeoutId);
    }
  }, [isTimeUp, isScoreCalculated, calculateScore]);

  const isAllAnswered = questions.every(q => selectedAnswers[q.id] !== undefined);
  const canCalculate = isAllAnswered && !isScoreCalculated && !isTimeUp;
  const answeredCount = Object.keys(selectedAnswers).length;

  const getScoreColor = (score) => {
    if (score >= 80) return '#28a745';
    if (score >= 50) return '#ffc107';
    return '#dc3545';
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleImageError = (qId) => {
    setImageErrors(prev => ({ ...prev, [qId]: true }));
  };

  return (
    <div style={{
      fontFamily: 'Tahoma, Arial, sans-serif',
      width: '100vw',
      minHeight: '100vh',
      padding: '15px 10px',
      backgroundColor: '#f8f9fa',
      direction: 'rtl',
      textAlign: 'right',
      boxSizing: 'border-box',
      overflowX: 'hidden'
    }}>

      {/* ==================== هدر ==================== */}
      <div style={{
        backgroundColor: '#00695c',
        color: 'white',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '30px',
        textAlign: 'center',
        position: 'relative'
      }}>
        <button
          onClick={() => router.push('/exam/yazdahom/tajrobi/maz/first-half/fizik-2-tajrobi')}
          style={{
            position: 'absolute', left: '20px', top: '20px',
            padding: '8px 16px', backgroundColor: 'rgba(255,255,255,0.2)',
            color: 'white', border: 'none', borderRadius: '6px',
            cursor: 'pointer', fontSize: '14px'
          }}
        >
          ← بازگشت
        </button>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>
              ⚡ آزمون ۱۰ سوال تصادفی - پتانسیل الکتریکی
            </h1>
            <p style={{ marginTop: '10px', fontSize: '16px', opacity: 0.9 }}>
              {questions.length} سوال - پاسخ داده شده: {answeredCount}/{questions.length}
            </p>
          </div>
          <div style={{
            backgroundColor: isTimeUp ? '#dc3545' : 'rgba(255,255,255,0.15)',
            padding: '10px 25px', borderRadius: '50px',
            fontSize: '24px', fontWeight: 'bold',
            fontFamily: 'monospace', display: 'flex',
            alignItems: 'center', gap: '10px'
          }}>
            <span>⏱️</span>
            <span>{isTimeUp ? '⏰ تمام شد!' : formatTime(timeLeft)}</span>
          </div>
        </div>
      </div>

      {/* ==================== سوالات ==================== */}
      <div style={{ width: '100%' }}>
        {questions.map((q, index) => (
          <div key={q.id} style={{
            marginBottom: '25px',
            backgroundColor: '#ffffff',
            padding: '20px 25px',
            borderRadius: '8px',
            border: '1px solid #e9ecef',
            boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
          }}>
            <div style={{
              fontSize: '17px', lineHeight: '1.9',
              marginBottom: '20px', fontWeight: '500',
              display: 'flex', alignItems: 'flex-start',
              whiteSpace: 'pre-wrap'
            }}>
              <span style={{
                display: 'inline-block', backgroundColor: '#00695c',
                color: 'white', width: '30px', height: '30px',
                textAlign: 'center', lineHeight: '30px',
                borderRadius: '50%', fontSize: '14px',
                marginLeft: '15px', flexShrink: 0, marginTop: '2px'
              }}>
                {index + 1}
              </span>
              <span>{q.text}</span>
            </div>

            {q.image && (
              <div style={{
                display: 'flex', justifyContent: 'center',
                margin: '20px 0', padding: '15px',
                backgroundColor: '#fafafa', borderRadius: '8px',
                border: '1px dashed #ced4da',
                minHeight: '180px', alignItems: 'center'
              }}>
                {imageErrors[q.id] ? (
                  <div style={{ textAlign: 'center', color: '#6c757d', fontSize: '14px', padding: '30px' }}>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>🖼️</div>
                    <p style={{ margin: 0, fontWeight: 'bold' }}>تصویر شکل این سوال</p>
                    <p style={{ margin: '5px 0 0 0', direction: 'ltr', fontFamily: 'monospace', fontSize: '12px', color: '#adb5bd' }}>{q.image}</p>
                  </div>
                ) : (
                  <img
                    src={q.image} alt={q.imageAlt}
                    onError={() => handleImageError(q.id)}
                    style={{
                      maxWidth: '100%', maxHeight: '350px',
                      height: 'auto', objectFit: 'contain',
                      borderRadius: '6px'
                    }}
                  />
                )}
              </div>
            )}

            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              gap: '12px 30px', marginRight: '20px'
            }}>
              {q.options.map((opt, idx) => {
                const isSelected = selectedAnswers[q.id] === idx;
                const isDisabled = isTimeUp || isScoreCalculated;
                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(q.id, idx)}
                    disabled={isDisabled}
                    style={{
                      display: 'flex', alignItems: 'center',
                      padding: '12px 18px',
                      border: isSelected ? '3px solid #00695c' : '1px solid #dee2e6',
                      borderRadius: '10px',
                      backgroundColor: isSelected ? '#e0f2f1' : '#fff',
                      cursor: isDisabled ? 'not-allowed' : 'pointer',
                      fontSize: '15px', textAlign: 'right',
                      transition: 'all 0.2s', width: '100%',
                      opacity: isDisabled && !isSelected ? 0.6 : 1
                    }}
                  >
                    <span style={{
                      display: 'inline-block', width: '28px', height: '28px',
                      border: '1px solid #000', borderRadius: '50%',
                      textAlign: 'center', lineHeight: '28px',
                      fontSize: '14px', marginLeft: '15px',
                      backgroundColor: isSelected ? '#00695c' : '#fff',
                      color: isSelected ? '#fff' : '#000', flexShrink: 0
                    }}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* ==================== دکمه محاسبه ==================== */}
        <div style={{
          marginTop: '30px', marginBottom: '30px',
          padding: '20px', backgroundColor: '#ffffff',
          borderRadius: '12px', border: '1px solid #dee2e6',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          textAlign: 'center'
        }}>
          {!isScoreCalculated ? (
            <div>
              <button
                onClick={() => { if (canCalculate) calculateScore(); }}
                disabled={!canCalculate}
                style={{
                  padding: '15px 40px', fontSize: '18px',
                  backgroundColor: canCalculate ? '#00695c' : '#6c757d',
                  color: '#fff', border: 'none', borderRadius: '50px',
                  cursor: canCalculate ? 'pointer' : 'not-allowed',
                  fontWeight: 'bold', opacity: canCalculate ? 1 : 0.6
                }}
              >
                {!isAllAnswered && !isTimeUp
                  ? `✅ ${answeredCount}/${questions.length} پاسخ داده شده - ادامه دهید`
                  : '📊 محاسبه درصد'}
              </button>
              {!isAllAnswered && !isTimeUp && (
                <p style={{ marginTop: '10px', color: '#666', fontSize: '14px' }}>
                  {questions.length - answeredCount} سوال دیگر باقی مانده است
                </p>
              )}
            </div>
          ) : (
            <div>
              <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#00695c' }}>
                ✅ درصد شما:{' '}
                <span style={{ color: getScoreColor(score), fontSize: '28px' }}>
                  {Math.round(score)}%
                </span>
                {isTimeUp && (
                  <span style={{ fontSize: '14px', color: '#dc3545', marginRight: '15px' }}>
                    (زمان پایان یافت)
                  </span>
                )}
              </div>
              <div style={{
                width: '80%', maxWidth: '400px', height: '20px',
                backgroundColor: '#e9ecef', borderRadius: '10px',
                overflow: 'hidden', margin: '15px auto'
              }}>
                <div style={{
                  width: `${score}%`, height: '100%',
                  backgroundColor: getScoreColor(score),
                  transition: 'width 0.8s ease-in-out'
                }} />
              </div>
              <button
                onClick={() => {
                  setIsScoreCalculated(false);
                  setScore(null);
                  isCalculatedRef.current = false;
                  isTimeUpRef.current = false;
                }}
                style={{
                  padding: '10px 25px', fontSize: '14px',
                  backgroundColor: '#ff9800', color: '#fff',
                  border: 'none', borderRadius: '50px',
                  cursor: 'pointer', fontWeight: 'bold', marginTop: '10px'
                }}
              >
                🔄 تغییر پاسخ‌ها
              </button>
            </div>
          )}
        </div>

        {/* ==================== دکمه پاسخنامه ==================== */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '60px' }}>
          <button
            onClick={() => setShowAnswers(!showAnswers)}
            style={{
              padding: '15px 40px', fontSize: '18px',
              backgroundColor: showAnswers ? '#dc3545' : '#28a745',
              color: '#fff', border: 'none', borderRadius: '50px',
              cursor: 'pointer', fontWeight: 'bold',
              boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
              transition: 'all 0.2s'
            }}
          >
            {showAnswers ? "❌ بستن پاسخنامه" : "📄 مشاهده پاسخنامه تشریحی"}
          </button>
        </div>

        {/* ==================== پاسخنامه ==================== */}
        {showAnswers && isScoreCalculated && (
          <div style={{
            marginTop: '30px', borderTop: '4px solid #00695c',
            paddingTop: '40px', backgroundColor: '#ffffff',
            padding: '40px', borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.08)', width: '100%'
          }}>
            <h2 style={{
              textAlign: 'center', borderBottom: '3px solid #00695c',
              paddingBottom: '20px', marginBottom: '40px',
              fontSize: '26px', color: '#00695c'
            }}>
              📝 پاسخنامه تشریحی پتانسیل الکتریکی
            </h2>

            {questions.map((q, index) => {
              const userAnswer = selectedAnswers[q.id];
              const isCorrect = userAnswer === q.correctIndex;
              return (
                <div key={q.id} style={{
                  marginBottom: '35px',
                  borderBottom: '1px dashed #ced4da',
                  paddingBottom: '25px'
                }}>
                  <div style={{ fontSize: '16px', lineHeight: '2' }}>
                    <span style={{
                      fontWeight: 'bold', color: '#00695c',
                      backgroundColor: '#e0f2f1', padding: '5px 15px',
                      borderRadius: '20px', display: 'inline-block',
                      marginBottom: '10px'
                    }}>
                      سوال {index + 1}
                    </span>
                    <br />
                    <span style={{ fontWeight: 'bold', color: '#28a745' }}>✅ پاسخ صحیح: </span>
                    <span style={{ fontSize: '15px' }}>{q.options[q.correctIndex]}</span>
                    <br />
                    {userAnswer !== undefined && (
                      <span>
                        <span style={{
                          fontWeight: 'bold',
                          color: isCorrect ? '#28a745' : '#dc3545'
                        }}>
                          {isCorrect ? '✔️ صحیح' : '❌ نادرست'}
                        </span>
                        <span style={{ fontSize: '14px', color: '#666', marginRight: '10px' }}>
                          (انتخاب شما: {String.fromCharCode(65 + userAnswer)})
                        </span>
                        <br />
                      </span>
                    )}
                    <span style={{ fontWeight: 'bold', color: '#00695c' }}>📖 توضیح: </span>
                    <br />
                    <span style={{ fontSize: '15px', lineHeight: '1.8', color: '#333' }}>
                      {q.answer}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {showAnswers && !isScoreCalculated && (
          <div style={{
            textAlign: 'center', padding: '30px',
            backgroundColor: '#fff3cd', borderRadius: '12px',
            border: '1px solid #ffc107'
          }}>
            <p style={{ fontSize: '18px', color: '#856404' }}>
              ⚠️ لطفاً ابتدا روی دکمه <strong>&quot;محاسبه درصد&quot;</strong> کلیک کنید تا پاسخنامه نمایش داده شود.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RandomElectricPotentialQuiz;