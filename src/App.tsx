import { useState, useEffect, useRef, useCallback } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Mono:wght@300;400;500&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&display=swap');`;

// ─── PRACTICE CONTENT ─────────────────────────────────────────────────────────

const PRACTICES = [

  // ── INTRO ──────────────────────────────────────────────────────────────────
  {
    id: "intro",
    phase: null,
    type: "intro",
    heading: "Between stimulus and response,\nthere is a space.",
    subheading: "In that space is our power to choose our response.\nIn our response lies our growth and our freedom.",
    attribution: "— Viktor E. Frankl",
    body: "Most of what feels automatic isn't. It's just fast.\n\nThis is a short self-guided reset — four practices, about sixteen minutes — for slowing the gap between what happens and how you respond to it.\n\nYou can move through all four in sequence or begin with any one.",
    practices: [
      { id: "breath",   label: "Breath",    duration: "5 min", desc: "Fuller breathing to settle the nervous system." },
      { id: "vocal",    label: "Voice",     duration: "1 min", desc: "Simple vocalization to notice what's present." },
      { id: "bodyscan", label: "Body Scan", duration: "5 min", desc: "Steady attention through the body, region by region." },
      { id: "sound",    label: "Sound",     duration: "5 min", desc: "Using sound as an anchor for present-moment attention." },
    ],
  },

  // ── BREATH ─────────────────────────────────────────────────────────────────
  {
    id: "breath",
    phase: "Breath",
    type: "timed_practice",
    duration: 300,
    rounds: [
      {
        id: "orientation",
        heading: "Most people never finish the exhale.",
        body: "The breath has four parts: the inhale, the brief pause at the top, the exhale, and the pause at the bottom before the next breath begins.\n\nThe inhale activates. The exhale releases. When breathing stays shallow — when the exhale cuts short — the nervous system stays slightly elevated. Not in crisis. Just never fully off.\n\nFor the next five minutes, we extend the exhale and let the breath use more of the available space.\n\nWherever you are with your breath right now — take a moment, then exhale from the mouth as long as you comfortably can. Let that be the reset before we begin.",
        cta: "I'm ready",
        timed: false,
      },
      {
        id: "round_1",
        heading: "Round one — breathe into the belly.",
        body: "Inhale through the nose, directing the breath downward into the belly — let it expand.\n\nFill. Hold briefly at the top.\n\nOpen your mouth and let it go.\n\nNotice whether your shoulders were involved. Most shallow breathers lift the shoulders on the inhale. See if you can let that go and keep the movement lower — in the abdomen.\n\nThree rounds. Follow the timing.",
        cta: "Begin",
        timed: true,
        timerLabel: "Belly breath — 3 rounds",
        timerSeconds: 90,
        instruction: "Nose → belly → fill → hold → mouth → release",
      },
      {
        id: "round_2",
        heading: "Round two — belly and chest.",
        body: "Inhale into the belly first, then let the breath continue upward into the chest.\n\nFill both. Hold briefly.\n\nOpen your mouth — let it go.\n\nYou may notice a shift in the chest — more room, a slight softening. You may not notice much yet. Either is fine. The practice is in the doing, not the result.\n\nFour rounds.",
        cta: "Continue",
        timed: true,
        timerLabel: "Belly and chest — 4 rounds",
        timerSeconds: 120,
        instruction: "Nose → belly → chest → fill → hold → mouth → release",
      },
      {
        id: "round_3",
        heading: "Round three — the full breath.",
        body: "Inhale into the belly, then the chest, then let it travel all the way up — filling as completely as you can.\n\nAt the top, take one more small sip of air. Then another.\n\nHold. Then open your mouth and let it go in a long, audible sigh.\n\nThree rounds. Let the exhale be longer than feels necessary.",
        cta: "Continue",
        timed: true,
        timerLabel: "Full breath — 3 rounds",
        timerSeconds: 90,
        instruction: "Nose → belly → chest → up → sip → sip → hold → sigh out",
      },
      {
        id: "rest",
        heading: "Sit for a moment.",
        body: "You've just moved more air through the lungs than you probably have all day.\n\nDon't analyze what you're feeling. Don't try to name it or hold onto it.\n\nJust notice whether anything is different from when you started — in the chest, the shoulders, the pace of the breath.\n\nSit here for one full breath before continuing.",
        cta: "Continue",
        timed: false,
      },
    ],
    next: "vocal",
  },

  // ── VOCAL ──────────────────────────────────────────────────────────────────
  {
    id: "vocal",
    phase: "Voice",
    type: "timed_practice",
    duration: 60,
    rounds: [
      {
        id: "vocal_intro",
        heading: "Make a sound.",
        body: "Not a word. Not a performance. Just an open, sustained sound — whatever comes when you take a breath and let it out with your mouth open.\n\nA hum. A tone. A low \"ahhh.\" Whatever arises.\n\nThe purpose is simple: to notice what happens when sound moves through the body. There is often a quality of release, or presence, or settling — or nothing in particular. All of that is fine.\n\nOne minute. No agenda. Just let sound come.",
        cta: "Begin",
        timed: true,
        timerLabel: "Open vocalization",
        timerSeconds: 60,
        instruction: "Breathe in — open — let sound come",
      },
      {
        id: "vocal_land",
        heading: "Notice what's different.",
        body: "Take a breath and let it out quietly.\n\nSomething often shifts after vocalization — a loosening in the throat or chest, a sense of having arrived a little more fully into the body, or simply a moment of quiet after the sound stops.\n\nYou don't need to make that mean anything. Just notice it before moving on.",
        cta: "Continue",
        timed: false,
      },
    ],
    next: "bodyscan",
  },

  // ── BODY SCAN ─────────────────────────────────────────────────────────────
  {
    id: "bodyscan",
    phase: "Body Scan",
    type: "timed_practice",
    duration: 300,
    rounds: [
      {
        id: "scan_intro",
        heading: "The body is already doing something. This is just paying attention to it.",
        body: "A body scan is not a relaxation exercise, though relaxation sometimes follows.\n\nIt is an attention practice — moving through the body region by region, noticing what's there without trying to change it.\n\nThe instruction is simple: look without fixing. Whatever you find — tension, ease, numbness, warmth, restlessness — see if you can let it be there for a moment before moving on.\n\nWe'll move from the feet upward. Follow the pace.",
        cta: "Begin",
        timed: false,
      },
      {
        id: "scan_feet",
        heading: "Feet and ground.",
        body: "Feel the contact between your feet and whatever is beneath them — floor, ground, the surface of a chair.\n\nNotice the weight pressing down. Notice the support pressing back.\n\nYou don't need to do anything with this. Just let attention rest here for a moment — steady, unhurried, without needing to move on.",
        cta: "Continue",
        timed: true,
        timerLabel: "Feet and ground",
        timerSeconds: 40,
        instruction: "Notice. Don't fix. Don't rush.",
      },
      {
        id: "scan_legs",
        heading: "Legs.",
        body: "Calves, knees, thighs.\n\nNotice whatever is present — tension, heaviness, ease, or nothing in particular. You may notice more on one side than the other.\n\nIf you find something uncomfortable, see if you can stay with it for a breath or two before moving. Not to force anything to change — just to give it a moment of steady attention before continuing.",
        cta: "Continue",
        timed: true,
        timerLabel: "Legs",
        timerSeconds: 40,
        instruction: "Steady attention. Curiosity, not correction.",
      },
      {
        id: "scan_torso",
        heading: "Belly, chest, and lower back.",
        body: "Notice how the breath is moving here — or whether it feels restricted.\n\nThe belly and chest are often where we hold without realizing it. A slight bracing. A breath that doesn't quite finish. A tightness that's been there long enough to feel normal.\n\nYou don't need to release anything deliberately. Just notice what's there. Sometimes noticing is enough.",
        cta: "Continue",
        timed: true,
        timerLabel: "Torso",
        timerSeconds: 50,
        instruction: "Notice the breath. Notice any holding.",
      },
      {
        id: "scan_shoulders",
        heading: "Shoulders, neck, and jaw.",
        body: "These tend to be where the day accumulates.\n\nNotice whether the shoulders are forward, raised, or tight. Notice the jaw — whether it's clenched or loose. Notice the throat.\n\nYou may find more here than expected. Let attention rest with it without trying to fix it. Simply being aware of tension is different from ignoring it — even if nothing visibly changes.",
        cta: "Continue",
        timed: true,
        timerLabel: "Shoulders, neck, jaw",
        timerSeconds: 50,
        instruction: "Let attention rest here. No forcing.",
      },
      {
        id: "scan_head",
        heading: "Head, face, and the quality of the mind.",
        body: "Notice the face — forehead, the space around the eyes, the scalp.\n\nThen notice the quality of your mind right now. Not the content — the quality. Is it busy or relatively quiet? Dense or a little more spacious than when you began?\n\nLet attention soften outward — to the air around you, the room, whatever ambient sound is present.\n\nSit with that for a moment before continuing.",
        cta: "Continue",
        timed: true,
        timerLabel: "Head and space",
        timerSeconds: 60,
        instruction: "Notice the quality — not the content.",
      },
      {
        id: "scan_land",
        heading: "Take a full breath.",
        body: "Let it out slowly.\n\nNotice whether something is different from when you started the scan — in the body, the breath, the pace of attention.\n\nYou don't need to hold onto anything. Just sit with one breath before moving on.",
        cta: "Continue",
        timed: false,
      },
    ],
    next: "sound",
  },

  // ── SOUND ──────────────────────────────────────────────────────────────────
  {
    id: "sound",
    phase: "Sound",
    type: "timed_practice",
    duration: 300,
    rounds: [
      {
        id: "sound_intro",
        heading: "Sound is one of the most effective anchors for present-moment attention.",
        body: "It arrives. It passes. It doesn't ask you to do anything — only to notice it.\n\nIn this practice, we use sound as a focal point — not to relax into, but to place attention on deliberately. The same way attention training uses the breath as an anchor, we'll use sound: noticing it, noticing when attention leaves, and returning.\n\nIn this digital practice, the sound is whatever is present in your environment right now. That's enough to work with.",
        cta: "Begin",
        timed: false,
      },
      {
        id: "sound_listen",
        heading: "Listen to what's present.",
        body: "Close your eyes if you haven't already.\n\nLet sound arrive without labeling it. Don't track it, don't evaluate it — just let it come and go while your attention rests in the act of listening.\n\nWhen attention leaves — toward a thought, a task, a physical sensation — notice that it left, and return to listening.\n\nThat's the whole practice. Place, lose, return. The returning is the repetition that builds the capacity.",
        cta: "Continue",
        timed: true,
        timerLabel: "Listening",
        timerSeconds: 120,
        instruction: "Place attention on sound. Notice when it leaves. Return.",
      },
      {
        id: "sound_inner",
        heading: "Now listen inward.",
        body: "Turn the same quality of attention toward the interior.\n\nYou may notice the sound of the breath, a subtle pulse, a ringing or hum in the ears, or simply quiet.\n\nSee if you can hold that quality of listening — soft, steady, not grasping — for the next two minutes.\n\nIf attention wanders, return to whatever is audible. Inside or outside — either is a valid anchor.",
        cta: "Continue",
        timed: true,
        timerLabel: "Inward listening",
        timerSeconds: 120,
        instruction: "Soft attention. Notice and return.",
      },
      {
        id: "sound_land",
        heading: "Stay here for a breath.",
        body: "Notice whether the quality of your attention has shifted — whether there is more stillness or more space than when you sat down.\n\nIf you drifted, that's expected. The practice is the returning, not the staying.\n\nThe live guided session uses sound instruments — gongs, singing bowls, and overtone instruments — to create a sustained listening environment that's difficult to replicate alone. If this practice opened something, that's the direction to go.",
        cta: "Complete",
        timed: false,
      },
    ],
    next: "close",
  },

  // ── CLOSE ──────────────────────────────────────────────────────────────────
  {
    id: "close",
    phase: null,
    type: "close",
    heading: "You just did something real.",
    body: "Breath, voice, body, sound — four short practices for settling attention and reconnecting to what's actually happening in the body.\n\nThis is complete on its own. You don't need to do anything else with it.\n\nIf you want to go further — the live guided session runs for sixty minutes with hands-on facilitation, live sound instruments, and a structured arc from breathwork through deep listening. It's a different depth of the same work.",
    cta_label: "Book a session",
    cta_url: "https://www.soundsoulcenter.com/booking-calendar/introductory-call",
  },
];

// ─── STYLES ───────────────────────────────────────────────────────────────────

const styles = `
  ${FONTS}

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy: #0D1B2A;
    --navy-mid: #152233;
    --navy-light: #1E2F42;
    --gold: #C9A84C;
    --gold-dim: #8B7235;
    --cream: #F5F0E8;
    --slate: #4A5568;
    --muted: #8A9AB0;
    --text: #E8E0D0;
    --text-dim: #8A9AB0;
    --border: rgba(201,168,76,0.15);
    --border-bright: rgba(201,168,76,0.35);
    --teal: #4A7C6F;
  }

  body { background: var(--navy); color: var(--text); font-family: 'Crimson Pro', Georgia, serif; min-height: 100vh; }

  .gp-root {
    min-height: 100vh;
    background: var(--navy);
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
  }

  .gp-root::before {
    content: '';
    position: fixed;
    top: -30%;
    right: -10%;
    width: 60%;
    height: 70%;
    background: radial-gradient(ellipse, rgba(201,168,76,0.03) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }

  .gp-header {
    width: 100%; max-width: 680px;
    padding: 40px 32px 0;
    display: flex; align-items: baseline; gap: 14px;
    position: relative; z-index: 1;
  }

  .gp-wordmark { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 13px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gold-dim); }
  .gp-sep { width: 1px; height: 11px; background: var(--border-bright); display: inline-block; vertical-align: middle; }
  .gp-wordmark-full { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 11px; letter-spacing: 0.12em; color: var(--muted); }

  .gp-phase-bar {
    width: 100%; max-width: 680px;
    padding: 24px 32px 0;
    display: flex; gap: 6px; align-items: center;
    position: relative; z-index: 1;
  }

  .gp-phase-pip { font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--slate); transition: color 0.4s; display: flex; align-items: center; gap: 5px; }
  .gp-phase-pip.active { color: var(--gold); }
  .gp-phase-pip.complete { color: var(--gold-dim); }

  .gp-phase-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--slate); transition: all 0.4s; flex-shrink: 0; }
  .gp-phase-pip.active .gp-phase-dot { background: var(--gold); box-shadow: 0 0 6px rgba(201,168,76,0.5); }
  .gp-phase-pip.complete .gp-phase-dot { background: var(--gold-dim); }
  .gp-phase-line { flex: 1; height: 1px; background: var(--border); }

  .gp-content {
    width: 100%; max-width: 680px;
    padding: 44px 32px 120px;
    position: relative; z-index: 1;
    animation: gpFade 0.45s ease forwards;
  }

  @keyframes gpFade {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── INTRO ───────────────────────────────────────────────────────────────── */
  .gp-frankl { margin-bottom: 44px; }

  .gp-frankl-quote { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-style: italic; font-size: 26px; line-height: 1.35; color: var(--cream); margin-bottom: 10px; white-space: pre-line; }
  .gp-frankl-attr { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.12em; color: var(--gold-dim); margin-bottom: 24px; }
  .gp-frankl-body { font-family: 'Crimson Pro', serif; font-size: 17px; line-height: 1.75; color: var(--text-dim); white-space: pre-line; }

  .gp-practice-menu { display: flex; flex-direction: column; gap: 8px; margin-bottom: 36px; }

  .gp-practice-card { display: flex; align-items: center; gap: 20px; padding: 18px 22px; background: var(--navy-light); border: 1px solid var(--border); cursor: pointer; transition: all 0.2s; -webkit-tap-highlight-color: transparent; text-align: left; width: 100%; }
  .gp-practice-card:hover { border-color: var(--border-bright); background: rgba(201,168,76,0.04); }

  .gp-practice-num { font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 0.1em; color: var(--gold-dim); flex-shrink: 0; width: 20px; }
  .gp-practice-info { flex: 1; }
  .gp-practice-name { font-family: 'Cormorant Garamond', serif; font-size: 19px; color: var(--cream); margin-bottom: 3px; }
  .gp-practice-desc { font-family: 'Crimson Pro', serif; font-style: italic; font-size: 14px; color: var(--muted); line-height: 1.4; }
  .gp-practice-dur { font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.1em; color: var(--slate); flex-shrink: 0; }

  .gp-begin-all { padding: 14px 34px; background: rgba(201,168,76,0.10); border: 1px solid var(--gold); color: var(--gold); font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; transition: all 0.25s; -webkit-tap-highlight-color: transparent; }
  .gp-begin-all:hover { background: rgba(201,168,76,0.18); }

  /* ── PRACTICE ────────────────────────────────────────────────────────────── */
  .gp-phase-label { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold-dim); margin-bottom: 20px; }

  .gp-heading { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 27px; line-height: 1.3; color: var(--cream); margin-bottom: 24px; white-space: pre-line; }

  .gp-body { font-family: 'Crimson Pro', serif; font-size: 18px; line-height: 1.8; color: var(--text-dim); white-space: pre-line; margin-bottom: 32px; }

  .gp-instruction-bar { border-left: 2px solid var(--gold-dim); padding: 12px 18px; margin-bottom: 28px; font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.1em; color: var(--muted); line-height: 1.6; }

  /* ── TIMER ───────────────────────────────────────────────────────────────── */
  .gp-timer-wrap { margin-bottom: 36px; }
  .gp-timer-label { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-bottom: 12px; }
  .gp-timer-track { width: 100%; height: 2px; background: var(--border); position: relative; margin-bottom: 10px; }
  .gp-timer-fill { height: 100%; background: var(--gold); transition: width 1s linear; box-shadow: 0 0 8px rgba(201,168,76,0.4); }
  .gp-timer-display { font-family: 'DM Mono', monospace; font-size: 13px; color: var(--gold-dim); letter-spacing: 0.1em; }
  .gp-timer-controls { display: flex; gap: 10px; margin-top: 14px; }
  .gp-timer-btn { padding: 8px 18px; background: transparent; border: 1px solid var(--border); color: var(--muted); font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; transition: all 0.2s; }
  .gp-timer-btn:hover { border-color: var(--border-bright); color: var(--cream); }
  .gp-timer-btn.active { border-color: var(--gold-dim); color: var(--gold-dim); }

  /* ── CTA ─────────────────────────────────────────────────────────────────── */
  .gp-action-row { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }

  .gp-cta { padding: 14px 34px; background: rgba(201,168,76,0.10); border: 1px solid var(--gold); color: var(--gold); font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; transition: all 0.25s; -webkit-tap-highlight-color: transparent; }
  .gp-cta:hover { background: rgba(201,168,76,0.18); }
  .gp-cta:disabled { opacity: 0.3; cursor: default; }

  .gp-skip { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--slate); background: none; border: none; cursor: pointer; padding: 0; transition: color 0.2s; }
  .gp-skip:hover { color: var(--muted); }

  /* ── CLOSE ───────────────────────────────────────────────────────────────── */
  .gp-close-heading { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 32px; color: var(--gold); margin-bottom: 20px; letter-spacing: 0.04em; }

  .gp-close-body { font-family: 'Crimson Pro', serif; font-size: 18px; line-height: 1.8; color: var(--text-dim); white-space: pre-line; margin-bottom: 44px; }

  .gp-close-sequence { border: 1px solid var(--border); border-left: 3px solid var(--gold-dim); padding: 24px 28px; margin-bottom: 40px; background: rgba(21,34,51,0.4); }

  .gp-close-seq-label { font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold-dim); margin-bottom: 16px; }

  .gp-close-seq-item { font-family: 'Crimson Pro', serif; font-size: 16px; color: var(--text-dim); padding: 5px 0; border-bottom: 1px solid var(--border); display: flex; gap: 16px; }
  .gp-close-seq-item:last-child { border-bottom: none; }

  .gp-close-seq-time { font-family: 'DM Mono', monospace; font-size: 10px; color: var(--slate); padding-top: 3px; flex-shrink: 0; width: 50px; }

  .gp-book-btn { display: inline-block; padding: 16px 40px; background: rgba(74,124,111,0.15); border: 1px solid var(--teal); color: #7DBFB0; font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; transition: all 0.25s; text-decoration: none; margin-bottom: 20px; -webkit-tap-highlight-color: transparent; }
  .gp-book-btn:hover { background: rgba(74,124,111,0.28); }

  .gp-restart { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--slate); background: none; border: none; cursor: pointer; padding: 0; display: block; margin-top: 24px; transition: color 0.2s; }
  .gp-restart:hover { color: var(--muted); }

  /* ── DISCLAIMER ──────────────────────────────────────────────────────────── */
  .gp-disclaimer { position: fixed; bottom: 0; left: 0; right: 0; padding: 9px 24px; background: rgba(13,27,42,0.96); border-top: 1px solid var(--border); font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.09em; color: var(--slate); text-align: center; backdrop-filter: blur(8px); z-index: 100; }

  @media (max-width: 600px) {
    .gp-header, .gp-phase-bar, .gp-content { padding-left: 18px; padding-right: 18px; }
    .gp-heading { font-size: 23px; }
    .gp-frankl-quote { font-size: 21px; }
  }
`;

// ─── TIMER HOOK ───────────────────────────────────────────────────────────────

function useTimer(seconds, onComplete) {
  const [remaining, setRemaining] = useState(seconds);
  const [running, setRunning]     = useState(false);
  const ref                       = useRef(null);

  useEffect(() => { setRemaining(seconds); setRunning(false); }, [seconds]);

  useEffect(() => {
    if (!running) { clearInterval(ref.current); return; }
    ref.current = setInterval(() => {
      setRemaining(r => {
        if (r <= 1) { clearInterval(ref.current); setRunning(false); onComplete?.(); return 0; }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(ref.current);
  }, [running, onComplete]);

  const toggle = () => setRunning(r => !r);
  const reset  = () => { setRunning(false); setRemaining(seconds); };
  const pct    = ((seconds - remaining) / seconds) * 100;
  const fmt    = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;

  return { remaining, running, toggle, reset, pct, fmt };
}

// ─── PHASE ORDER ──────────────────────────────────────────────────────────────

const PHASE_ORDER  = ["breath", "vocal", "bodyscan", "sound"];
const PHASE_LABELS = { breath: "Breath", vocal: "Voice", bodyscan: "Body Scan", sound: "Sound" };

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function GuidedPractice() {
  const [screen, setScreen]         = useState("intro");
  const [practiceId, setPracticeId] = useState(null);
  const [roundIdx, setRoundIdx]     = useState(0);
  const [animKey, setAnimKey]       = useState(0);
  const [timerDone, setTimerDone]   = useState(false);

  const practice = PRACTICES.find(p => p.id === practiceId);
  const round    = practice?.rounds?.[roundIdx];

  const advance = useCallback((fn) => {
    setAnimKey(k => k + 1);
    setTimerDone(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    fn();
  }, []);

  const startPractice = useCallback((id) => {
    advance(() => { setPracticeId(id); setRoundIdx(0); setScreen("practice"); });
  }, [advance]);

  const nextRound = useCallback(() => {
    if (!practice) return;
    if (roundIdx < practice.rounds.length - 1) {
      advance(() => setRoundIdx(r => r + 1));
    } else {
      if (practice.next === "close") {
        advance(() => setScreen("close"));
      } else {
        advance(() => { setPracticeId(practice.next); setRoundIdx(0); });
      }
    }
  }, [practice, roundIdx, advance]);

  const resetAll = useCallback(() => {
    advance(() => { setScreen("intro"); setPracticeId(null); setRoundIdx(0); });
  }, [advance]);

  const timerSeconds = round?.timed ? round.timerSeconds : 0;
  const { remaining, running, toggle, reset: resetTimer, pct, fmt } = useTimer(
    timerSeconds,
    () => setTimerDone(true)
  );

  useEffect(() => { resetTimer(); setTimerDone(false); }, [roundIdx, practiceId]);

  const PhaseBar = () => {
    if (screen !== "practice" || !practiceId) return null;
    const activeIdx = PHASE_ORDER.indexOf(practiceId);
    return (
      <div className="gp-phase-bar">
        {PHASE_ORDER.map((ph, i) => (
          <div key={ph} style={{ display: "flex", alignItems: "center", flex: 1 }}>
            <div className={`gp-phase-pip${ph === practiceId ? " active" : i < activeIdx ? " complete" : ""}`}>
              <div className="gp-phase-dot" />
              {PHASE_LABELS[ph]}
            </div>
            {i < PHASE_ORDER.length - 1 && <div className="gp-phase-line" />}
          </div>
        ))}
      </div>
    );
  };

  // ── RENDERS ────────────────────────────────────────────────────────────────

  const renderIntro = () => {
    const intro = PRACTICES[0];
    return (
      <div key={`intro-${animKey}`}>
        <div className="gp-frankl">
          <div className="gp-frankl-quote">{intro.heading}</div>
          <div className="gp-frankl-attr">{intro.attribution}</div>
          <div className="gp-frankl-body">{intro.body}</div>
        </div>
        <div className="gp-practice-menu">
          {intro.practices.map((p, i) => (
            <button key={p.id} className="gp-practice-card" onClick={() => startPractice(p.id)}>
              <div className="gp-practice-num">0{i + 1}</div>
              <div className="gp-practice-info">
                <div className="gp-practice-name">{p.label}</div>
                <div className="gp-practice-desc">{p.desc}</div>
              </div>
              <div className="gp-practice-dur">{p.duration}</div>
            </button>
          ))}
        </div>
        <button className="gp-begin-all" onClick={() => startPractice("breath")}>
          Begin all four in sequence
        </button>
      </div>
    );
  };

  const renderPractice = () => {
    if (!round) return null;
    return (
      <div key={`round-${practiceId}-${roundIdx}-${animKey}`}>
        {practice?.phase && <div className="gp-phase-label">{practice.phase}</div>}
        <div className="gp-heading">{round.heading}</div>
        <div className="gp-body">{round.body}</div>

        {round.instruction && (
          <div className="gp-instruction-bar">{round.instruction}</div>
        )}

        {round.timed && (
          <div className="gp-timer-wrap">
            <div className="gp-timer-label">{round.timerLabel}</div>
            <div className="gp-timer-track">
              <div className="gp-timer-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="gp-timer-display">{fmt}</div>
            <div className="gp-timer-controls">
              <button className={`gp-timer-btn${running ? " active" : ""}`} onClick={toggle}>
                {running ? "Pause" : remaining === timerSeconds ? "Start timer" : "Resume"}
              </button>
              {remaining < timerSeconds && !running && (
                <button className="gp-timer-btn" onClick={resetTimer}>Reset</button>
              )}
            </div>
          </div>
        )}

        <div className="gp-action-row">
          <button
            className="gp-cta"
            onClick={nextRound}
            disabled={round.timed && !timerDone && remaining > 0 && !running && remaining === timerSeconds}
          >
            {round.cta || "Continue"}
          </button>
          <button className="gp-skip" onClick={resetAll}>Start over</button>
        </div>
      </div>
    );
  };

  const renderClose = () => {
    const c = PRACTICES.find(p => p.id === "close");
    const seq = [
      { time: "5 min",  label: "Orientation" },
      { time: "15 min", label: "Three-part breathwork" },
      { time: "15 min", label: "Body scan" },
      { time: "15 min", label: "Live sound — gongs, singing bowls, overtone instruments" },
      { time: "10 min", label: "Grounding and close" },
    ];
    return (
      <div key={`close-${animKey}`}>
        <div className="gp-close-heading">{c.heading}</div>
        <div className="gp-close-body">{c.body}</div>
        <div className="gp-close-sequence">
          <div className="gp-close-seq-label">The full session — 60 minutes</div>
          {seq.map((s, i) => (
            <div key={i} className="gp-close-seq-item">
              <div className="gp-close-seq-time">{s.time}</div>
              <div>{s.label}</div>
            </div>
          ))}
        </div>
        <a className="gp-book-btn" href={c.cta_url} target="_blank" rel="noopener noreferrer">
          {c.cta_label}
        </a>
        <button className="gp-restart" onClick={resetAll}>Begin again</button>
      </div>
    );
  };

  return (
    <>
      <style>{styles}</style>
      <div className="gp-root">
        <div className="gp-header">
          <span className="gp-wordmark">Guided Practice</span>
          <div className="gp-sep" />
          <span className="gp-wordmark-full">Sound Soul Center</span>
        </div>

        <PhaseBar />

        <div className="gp-content" key={animKey}>
          {screen === "intro"    && renderIntro()}
          {screen === "practice" && renderPractice()}
          {screen === "close"    && renderClose()}
        </div>

        <div className="gp-disclaimer">
          Self-guided practice — not therapy, not crisis support.&nbsp;&nbsp;·&nbsp;&nbsp;Sound Soul Center&nbsp;&nbsp;·&nbsp;&nbsp;soundsoulcenter.com
        </div>
      </div>
    </>
  );
}