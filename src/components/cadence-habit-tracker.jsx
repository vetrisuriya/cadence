'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Check,
  Plus,
  Flame,
  Calendar,
  BarChart3,
  Settings,
  HelpCircle,
  Sun,
  Moon,
  Play,
  Pause,
  RotateCcw,
  Trash2,
  Edit3,
  Archive,
  Download,
  Upload,
  ShieldCheck,
  Sparkles,
  Trophy,
  Zap,
  Clock,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  X,
  Volume2,
  VolumeX,
  Coffee,
  Smile,
  Meh,
  Frown,
  Heart,
  Target,
  Award,
  Sliders,
  Minus,
  TrendingUp,
  RotateCw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

// ============================================================================
// CONSTANTS, PALETTES & SURFACE THEMES
// ============================================================================

const HABITS_STORAGE_KEY = 'cadence_habits_v2';
const JOURNAL_STORAGE_KEY = 'cadence_journal_v2';
const SETTINGS_STORAGE_KEY = 'cadence_settings_v2';
const SSR_FALLBACK_DATE = '2026-01-01';

const CATEGORIES = ['All', 'Health', 'Focus', 'Mindfulness', 'Learning', 'Fitness'];
const TIME_GROUPS = ['Morning', 'Afternoon', 'Evening', 'Anytime'];

const DIFFICULTY_XP = {
  Easy: 10,
  Medium: 20,
  Hard: 30,
};

const ACCENT_PALETTES = {
  noir: {
    id: 'noir',
    name: 'Classic Noir',
    primary: '#18181b',
    primaryDark: '#f4f4f5',
    primaryText: '#ffffff',
    primaryTextDark: '#09090b',
    softBg: 'rgba(24, 24, 27, 0.08)',
    softBgDark: 'rgba(244, 244, 245, 0.12)',
    softText: '#18181b',
    softTextDark: '#f4f4f5',
    border: 'rgba(24, 24, 27, 0.2)',
    borderDark: 'rgba(244, 244, 245, 0.22)',
    swatch: '#18181b',
    heat: ['#e4e4e7', '#a1a1aa', '#71717a', '#3f3f46', '#18181b'],
    heatDark: ['#27272a', '#3f3f46', '#71717a', '#a1a1aa', '#f4f4f5'],
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Sage',
    primary: '#059669',
    primaryDark: '#10b981',
    primaryText: '#ffffff',
    primaryTextDark: '#022c22',
    softBg: 'rgba(5, 150, 105, 0.1)',
    softBgDark: 'rgba(16, 185, 129, 0.15)',
    softText: '#047857',
    softTextDark: '#34d399',
    border: 'rgba(5, 150, 105, 0.28)',
    borderDark: 'rgba(16, 185, 129, 0.32)',
    swatch: '#10b981',
    heat: ['#e4e4e7', '#a7f3d0', '#34d399', '#10b981', '#047857'],
    heatDark: ['#27272a', '#064e3b', '#047857', '#10b981', '#34d399'],
  },
  indigo: {
    id: 'indigo',
    name: 'Royal Indigo',
    primary: '#4f46e5',
    primaryDark: '#818cf8',
    primaryText: '#ffffff',
    primaryTextDark: '#1e1b4b',
    softBg: 'rgba(79, 70, 229, 0.1)',
    softBgDark: 'rgba(129, 140, 248, 0.16)',
    softText: '#4338ca',
    softTextDark: '#a5b4fc',
    border: 'rgba(79, 70, 229, 0.28)',
    borderDark: 'rgba(129, 140, 248, 0.34)',
    swatch: '#6366f1',
    heat: ['#e4e4e7', '#c7d2fe', '#818cf8', '#4f46e5', '#3730a3'],
    heatDark: ['#27272a', '#312e81', '#4338ca', '#6366f1', '#a5b4fc'],
  },
  terracotta: {
    id: 'terracotta',
    name: 'Warm Terracotta',
    primary: '#c2410c',
    primaryDark: '#fb923c',
    primaryText: '#ffffff',
    primaryTextDark: '#431407',
    softBg: 'rgba(194, 65, 12, 0.1)',
    softBgDark: 'rgba(251, 146, 60, 0.15)',
    softText: '#9a3412',
    softTextDark: '#fdba74',
    border: 'rgba(194, 65, 12, 0.28)',
    borderDark: 'rgba(251, 146, 60, 0.34)',
    swatch: '#ea580c',
    heat: ['#e4e4e7', '#fed7aa', '#fb923c', '#ea580c', '#9a3412'],
    heatDark: ['#27272a', '#7c2d12', '#c2410c', '#f97316', '#fdba74'],
  },
  rose: {
    id: 'rose',
    name: 'Velvet Rose',
    primary: '#be123c',
    primaryDark: '#fb7185',
    primaryText: '#ffffff',
    primaryTextDark: '#4c0519',
    softBg: 'rgba(190, 18, 60, 0.1)',
    softBgDark: 'rgba(251, 113, 133, 0.15)',
    softText: '#9f1239',
    softTextDark: '#fda4af',
    border: 'rgba(190, 18, 60, 0.28)',
    borderDark: 'rgba(251, 113, 133, 0.34)',
    swatch: '#e11d48',
    heat: ['#e4e4e7', '#fecdd3', '#fb7185', '#e11d48', '#9f1239'],
    heatDark: ['#27272a', '#881337', '#be123c', '#f43f5e', '#fda4af'],
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean Slate',
    primary: '#0284c7',
    primaryDark: '#38bdf8',
    primaryText: '#ffffff',
    primaryTextDark: '#082f49',
    softBg: 'rgba(2, 132, 199, 0.1)',
    softBgDark: 'rgba(56, 189, 248, 0.15)',
    softText: '#0369a1',
    softTextDark: '#7dd3fc',
    border: 'rgba(2, 132, 199, 0.28)',
    borderDark: 'rgba(56, 189, 248, 0.34)',
    swatch: '#0ea5e9',
    heat: ['#e4e4e7', '#bae6fd', '#38bdf8', '#0284c7', '#075985'],
    heatDark: ['#27272a', '#0c4a6e', '#0369a1', '#0ea5e9', '#7dd3fc'],
  },
};

const SURFACE_THEMES = {
  crisp: {
    id: 'crisp',
    name: 'Pure Crisp White',
    mode: 'light',
    bg: '#fafafa',
    card: '#ffffff',
    headerBg: 'rgba(255, 255, 255, 0.85)',
    mutedBg: '#f4f4f5',
    border: '#e4e4e7',
    text: '#09090b',
  },
  alabaster: {
    id: 'alabaster',
    name: 'Warm Alabaster Paper',
    mode: 'light',
    bg: '#f8f6f1',
    card: '#fffdf9',
    headerBg: 'rgba(248, 246, 241, 0.88)',
    mutedBg: '#efeae0',
    border: '#e5dfd3',
    text: '#1c1917',
  },
  mist: {
    id: 'mist',
    name: 'Cool Mist Slate',
    mode: 'light',
    bg: '#f1f5f9',
    card: '#ffffff',
    headerBg: 'rgba(241, 245, 249, 0.88)',
    mutedBg: '#e2e8f0',
    border: '#cbd5e1',
    text: '#0f172a',
  },
  zinc: {
    id: 'zinc',
    name: 'Midnight Zinc',
    mode: 'dark',
    bg: '#09090b',
    card: '#111113',
    headerBg: 'rgba(9, 9, 11, 0.85)',
    mutedBg: '#18181b',
    border: '#27272a',
    text: '#fafafa',
  },
  obsidian: {
    id: 'obsidian',
    name: 'Deep Obsidian',
    mode: 'dark',
    bg: '#050507',
    card: '#0c0c10',
    headerBg: 'rgba(5, 5, 7, 0.88)',
    mutedBg: '#16161d',
    border: '#23232f',
    text: '#f8fafc',
  },
  pine: {
    id: 'pine',
    name: 'Nordic Pine Dark',
    mode: 'dark',
    bg: '#07110e',
    card: '#0d1a16',
    headerBg: 'rgba(7, 17, 14, 0.88)',
    mutedBg: '#132620',
    border: '#1f3b32',
    text: '#ecfdf5',
  },
};

const DEFAULT_SETTINGS = {
  userName: 'Alex',
  motto: 'Small daily improvements compound into remarkable results.',
  accentId: 'emerald',
  surfaceId: 'crisp',
  mode: 'light',
  density: 'cozy',
  weekStartsOn: 'monday',
  showQuote: true,
  soundEnabled: true,
};

const DAILY_QUOTES = [
  'We are what we repeatedly do. Excellence, then, is not an act, but a habit.',
  'Success is the product of daily habits—not once-in-a-lifetime transformations.',
  'Never miss twice. If you miss one day, get back on track as quickly as possible.',
  'Action precedes motivation. Start with two minutes and let momentum carry you.',
  'Your net consistency over 90 days matters far more than perfection on any single day.',
];

const MOOD_OPTIONS = [
  { id: 'great', label: 'Great', icon: Sparkles, color: '#10b981' },
  { id: 'good', label: 'Good', icon: Smile, color: '#0ea5e9' },
  { id: 'okay', label: 'Okay', icon: Meh, color: '#f59e0b' },
  { id: 'tough', label: 'Tough', icon: Frown, color: '#f43f5e' },
];

const QUICK_TEMPLATES = [
  { name: 'Drink 8 Glasses of Water', category: 'Health', timeOfDay: 'Morning', type: 'quantifiable', target: 8, unit: 'glasses', difficulty: 'Easy' },
  { name: '90-Min Deep Work Block', category: 'Focus', timeOfDay: 'Morning', type: 'boolean', target: 1, unit: '', difficulty: 'Hard' },
  { name: '10-Min Mindful Breathing', category: 'Mindfulness', timeOfDay: 'Morning', type: 'boolean', target: 1, unit: '', difficulty: 'Easy' },
  { name: 'Read 20 Pages', category: 'Learning', timeOfDay: 'Evening', type: 'quantifiable', target: 20, unit: 'pages', difficulty: 'Medium' },
  { name: '30-Min Strength or Cardio', category: 'Fitness', timeOfDay: 'Afternoon', type: 'boolean', target: 1, unit: '', difficulty: 'Hard' },
  { name: 'Zero Screens Before Bed', category: 'Health', timeOfDay: 'Evening', type: 'boolean', target: 1, unit: '', difficulty: 'Medium' },
];

const FAQ_ITEMS = [
  {
    id: 'local-privacy',
    question: 'Where does Cadence store my habits, journal entries, and settings?',
    answer:
      'Cadence is 100% local-first. Every habit, daily check-in, mood reflection, and visual preference is stored locally in your browser’s localStorage. No accounts or cloud servers are required, and you can export or import your entire dataset as a portable JSON file at any time in Settings & Studio.',
  },
  {
    id: 'xp-gamification',
    question: 'How do XP, Levels, and Milestone Achievements work?',
    answer:
      'Each completed habit awards XP based on its difficulty: Easy (+10 XP), Medium (+20 XP), and Hard (+30 XP). Every 250 XP levels you up, and consistent behavior unlocks permanent Milestone Badges such as 7-Day Spark, 14-Day Momentum, Perfect Day, and Century Club.',
  },
  {
    id: 'rest-days',
    question: 'How do Streak Freezes (Rest Days) protect my consistency?',
    answer:
      'Clicking "Rest" on a habit card marks that date as an intentional recovery day. It preserves your active streak without breaking it and excludes that date from penalizing your 30-Day Consistency Score.',
  },
  {
    id: 'focus-timer',
    question: 'How should I use the 2-Minute Rule & Pomodoro Focus Timer?',
    answer:
      'If a habit feels intimidating, launch the 2-Minute Rule preset to lower start-up friction. For deeper sessions like writing, studying, or coding, switch to the 15-Min Sprint or 25-Min Deep Focus Pomodoro presets and mark the habit complete as soon as the timer finishes.',
  },
  {
    id: 'mood-correlation',
    question: 'What does Mood vs. Completion Correlation measure?',
    answer:
      'By logging a quick 1-tap mood (Great, Good, Okay, Tough) in the Daily Check-in bar, Cadence cross-references your emotional energy with your daily habit completion rate—revealing how well your routines hold up even on tough days.',
  },
  {
    id: 'pwa-mobile',
    question: 'Can I use Cadence on mobile like a native app?',
    answer:
      'Yes. Cadence is designed mobile-first with a thumb-friendly bottom navigation bar, crisp touch targets, and local-first storage. When hosted on Vercel with a PWA manifest and service worker, you can install it directly to your iOS or Android Home Screen.',
  },
];

// ============================================================================
// DATE, AUDIO & HABIT CALCULATION HELPERS
// ============================================================================

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseLocalDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDays(dateStr, delta) {
  const dt = parseLocalDate(dateStr);
  dt.setDate(dt.getDate() + delta);
  return getLocalDateStr(dt);
}

function formatDisplayDate(dateStr, options = { month: 'short', day: 'numeric' }) {
  return parseLocalDate(dateStr).toLocaleDateString('en-US', options);
}

function playCompletionChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}

function isHabitDoneOnDate(habit, dateStr) {
  const entry = habit.logs?.[dateStr];
  if (!entry || entry === 'rest') return false;
  if (habit.type === 'quantifiable') {
    return Number(entry) >= (habit.target || 1);
  }
  return Boolean(entry);
}

function isHabitRestOnDate(habit, dateStr) {
  return habit.logs?.[dateStr] === 'rest';
}

function getHabitNumericValue(habit, dateStr) {
  const entry = habit.logs?.[dateStr];
  if (!entry || entry === 'rest') return 0;
  return typeof entry === 'number' ? entry : entry ? 1 : 0;
}

function computeCurrentStreak(habit, todayStr) {
  let streak = 0;
  let cursor = todayStr;
  if (!isHabitDoneOnDate(habit, cursor) && !isHabitRestOnDate(habit, cursor)) {
    cursor = addDays(cursor, -1);
  }
  for (let i = 0; i < 365; i++) {
    if (isHabitDoneOnDate(habit, cursor)) {
      streak += 1;
      cursor = addDays(cursor, -1);
    } else if (isHabitRestOnDate(habit, cursor)) {
      cursor = addDays(cursor, -1);
    } else {
      break;
    }
  }
  return streak;
}

function computeLongestStreak(habit, endDateStr) {
  const dates = Object.keys(habit.logs || {}).sort();
  if (dates.length === 0) return 0;
  let longest = 0;
  let current = 0;
  const start = dates[0];
  const end = endDateStr || SSR_FALLBACK_DATE;
  let cursor = start;
  let safety = 0;
  while (cursor <= end && safety < 730) {
    if (isHabitDoneOnDate(habit, cursor)) {
      current += 1;
      if (current > longest) longest = current;
    } else if (!isHabitRestOnDate(habit, cursor)) {
      current = 0;
    }
    cursor = addDays(cursor, 1);
    safety += 1;
  }
  return longest;
}

function createSeedData(todayStr) {
  const baseHabits = [
    {
      id: 'h-hydrate',
      name: 'Hydrate (8 Glasses)',
      category: 'Health',
      timeOfDay: 'Morning',
      type: 'quantifiable',
      target: 8,
      unit: 'glasses',
      difficulty: 'Easy',
      archived: false,
      createdAt: addDays(todayStr, -40),
      logs: {},
    },
    {
      id: 'h-deepwork',
      name: 'Deep Focus Session',
      category: 'Focus',
      timeOfDay: 'Morning',
      type: 'boolean',
      target: 1,
      unit: '',
      difficulty: 'Hard',
      archived: false,
      createdAt: addDays(todayStr, -40),
      logs: {},
    },
    {
      id: 'h-meditate',
      name: '10-Min Mindfulness',
      category: 'Mindfulness',
      timeOfDay: 'Morning',
      type: 'boolean',
      target: 1,
      unit: '',
      difficulty: 'Easy',
      archived: false,
      createdAt: addDays(todayStr, -38),
      logs: {},
    },
    {
      id: 'h-workout',
      name: '30-Min Movement',
      category: 'Fitness',
      timeOfDay: 'Afternoon',
      type: 'boolean',
      target: 1,
      unit: '',
      difficulty: 'Hard',
      archived: false,
      createdAt: addDays(todayStr, -36),
      logs: {},
    },
    {
      id: 'h-reading',
      name: 'Read Non-Fiction',
      category: 'Learning',
      timeOfDay: 'Evening',
      type: 'quantifiable',
      target: 20,
      unit: 'pages',
      difficulty: 'Medium',
      archived: false,
      createdAt: addDays(todayStr, -35),
      logs: {},
    },
  ];

  const journal = {};
  const moodPool = ['great', 'good', 'good', 'okay', 'great', 'tough', 'good'];

  for (let offset = 34; offset >= 1; offset--) {
    const dStr = addDays(todayStr, -offset);
    const seed = offset * 17;
    baseHabits.forEach((h, idx) => {
      const mod = (seed + idx * 13) % 10;
      if (mod >= 2) {
        h.logs[dStr] = h.type === 'quantifiable' ? h.target : true;
      } else if (mod === 1 && idx === 3) {
        h.logs[dStr] = 'rest';
      } else if (h.type === 'quantifiable' && mod === 1) {
        h.logs[dStr] = Math.max(1, Math.floor(h.target * 0.6));
      }
    });
    journal[dStr] = {
      mood: moodPool[offset % moodPool.length],
      note: offset === 1 ? 'Strong momentum throughout the morning focus block.' : '',
    };
  }

  baseHabits[0].logs[todayStr] = 5;
  baseHabits[2].logs[todayStr] = true;
  journal[todayStr] = { mood: 'good', note: '' };

  return { habits: baseHabits, journal };
}

// ============================================================================
// BRAND LOGO COMPONENT
// ============================================================================

function CadenceLogo({ accent }) {
  return (
    <div
      style={{ backgroundColor: accent.primary, color: accent.primaryText }}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm transition-colors"
      aria-hidden="true"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function CadenceHabitTracker() {
  // Deterministic SSR initial state to guarantee zero hydration mismatches
  const [hasHydrated, setHasHydrated] = useState(false);
  const [todayStr, setTodayStr] = useState(SSR_FALLBACK_DATE);
  const [greetingText, setGreetingText] = useState('Welcome');
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [habits, setHabits] = useState([]);
  const [journal, setJournal] = useState({});

  // Hydrate client clock, timezone date, and localStorage strictly after mount
  useEffect(() => {
    const clientToday = getLocalDateStr(new Date());
    setTodayStr(clientToday);

    const hr = new Date().getHours();
    setGreetingText(hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening');

    try {
      const savedSettings = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (savedSettings !== null) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(savedSettings) });
      }
    } catch {
      // ignore storage errors
    }

    const seed = createSeedData(clientToday);

    try {
      const rawHabits = window.localStorage.getItem(HABITS_STORAGE_KEY);
      if (rawHabits !== null) {
        const parsed = JSON.parse(rawHabits);
        if (Array.isArray(parsed)) {
          setHabits(parsed);
        } else {
          setHabits(seed.habits);
        }
      } else {
        setHabits(seed.habits);
      }
    } catch {
      setHabits(seed.habits);
    }

    try {
      const rawJournal = window.localStorage.getItem(JOURNAL_STORAGE_KEY);
      if (rawJournal !== null) {
        setJournal(JSON.parse(rawJournal));
      } else {
        setJournal(seed.journal);
      }
    } catch {
      setJournal(seed.journal);
    }

    setHasHydrated(true);
  }, []);

  // UI Navigation & Filters
  const [activeTab, setActiveTab] = useState('today');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [weekOffset, setWeekOffset] = useState(0);
  const [hoveredHeatDay, setHoveredHeatDay] = useState(null);
  const [openFaqId, setOpenFaqId] = useState('local-privacy');
  const [confirmReset, setConfirmReset] = useState(false);

  // Modals & Toasts
  const [isHabitModalOpen, setIsHabitModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [habitForm, setHabitForm] = useState({
    name: '',
    category: 'Focus',
    timeOfDay: 'Morning',
    type: 'boolean',
    target: 1,
    unit: '',
    difficulty: 'Medium',
  });

  const [timerHabit, setTimerHabit] = useState(null);
  const [timerPreset, setTimerPreset] = useState(120);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(120);
  const [timerRunning, setTimerRunning] = useState(false);

  const [toast, setToast] = useState(null);
  const toastTimeoutRef = useRef(null);
  const fileInputRef = useRef(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setToast(null), 3000);
  }, []);

  // Active Surface & Accent Tokens
  const surface = SURFACE_THEMES[settings.surfaceId] || SURFACE_THEMES.crisp;
  const isDark = surface.mode === 'dark';
  const rawAccent = ACCENT_PALETTES[settings.accentId] || ACCENT_PALETTES.emerald;
  const accent = useMemo(
    () => ({
      ...rawAccent,
      primary: isDark ? rawAccent.primaryDark : rawAccent.primary,
      primaryText: isDark ? rawAccent.primaryTextDark : rawAccent.primaryText,
      softBg: isDark ? rawAccent.softBgDark : rawAccent.softBg,
      softText: isDark ? rawAccent.softTextDark : rawAccent.softText,
      border: isDark ? rawAccent.borderDark : rawAccent.border,
      heat: isDark ? rawAccent.heatDark : rawAccent.heat,
    }),
    [rawAccent, isDark]
  );

  const cardStyle = {
    backgroundColor: surface.card,
    borderColor: surface.border,
  };

  // Persist to localStorage only AFTER initial client hydration completes
  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(habits));
    } catch {
      // ignore
    }
  }, [habits, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(journal));
    } catch {
      // ignore
    }
  }, [journal, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
      document.documentElement.classList.toggle('dark', isDark);
    } catch {
      // ignore
    }
  }, [settings, isDark, hasHydrated]);

  // SEO / GEO / AEO: Document Title, Meta Description & WebApplication + FAQPage JSON-LD
  useEffect(() => {
    document.title = 'Cadence — Daily Habit Tracker & Consistency Studio';

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Cadence is a customizable, local-first daily habit tracker featuring curated accent themes, XP gamification, mood journaling, a 12-week consistency heatmap, and deep Recharts analytics.'
    );

    const schemaId = 'cadence-jsonld';
    let scriptEl = document.getElementById(schemaId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: 'Cadence Daily Habit Tracker',
          applicationCategory: 'LifestyleApplication',
          operatingSystem: 'Any',
          isAccessibleForFree: true,
          description:
            'Local-first daily habit tracker with personalized studio themes, XP leveling, mood correlation analytics, 12-week heatmaps, and a Pomodoro/2-Minute Rule timer.',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          author: {
            '@type': 'Person',
            name: 'Vetri Suriya',
            url: 'https://vetrisuriya.in/',
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
      ],
    });
  }, []);

  // Focus Timer Countdown Loop
  useEffect(() => {
    if (!timerRunning) return undefined;
    const interval = setInterval(() => {
      setTimerSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          if (settings.soundEnabled) playCompletionChime();
          showToast('Focus session complete! Ready to check off your habit.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning, settings.soundEnabled, showToast]);

  // ==========================================================================
  // DERIVED METRICS & ANALYTICS
  // ==========================================================================

  const activeHabits = useMemo(() => habits.filter((h) => !h.archived), [habits]);
  const archivedHabits = useMemo(() => habits.filter((h) => h.archived), [habits]);

  const dailyQuote = useMemo(() => {
    const dayNum = parseLocalDate(todayStr).getDate();
    return DAILY_QUOTES[dayNum % DAILY_QUOTES.length];
  }, [todayStr]);

  const todayStats = useMemo(() => {
    const total = activeHabits.length;
    const completed = activeHabits.filter((h) => isHabitDoneOnDate(h, todayStr)).length;
    const rested = activeHabits.filter((h) => isHabitRestOnDate(h, todayStr)).length;
    const effectiveTotal = Math.max(0, total - rested);
    const pct = effectiveTotal === 0 ? (total > 0 ? 100 : 0) : Math.round((completed / effectiveTotal) * 100);
    return { total, completed, rested, pct };
  }, [activeHabits, todayStr]);

  const xpAndStreaks = useMemo(() => {
    let totalXP = 0;
    let totalCheckins = 0;
    let bestCurrentStreak = 0;
    let bestAllTimeStreak = 0;

    habits.forEach((h) => {
      const xpPerDone = DIFFICULTY_XP[h.difficulty] || 20;
      Object.keys(h.logs || {}).forEach((d) => {
        if (isHabitDoneOnDate(h, d)) {
          totalXP += xpPerDone;
          totalCheckins += 1;
        }
      });
      if (!h.archived) {
        const cur = computeCurrentStreak(h, todayStr);
        if (cur > bestCurrentStreak) bestCurrentStreak = cur;
      }
      const longest = computeLongestStreak(h, todayStr);
      if (longest > bestAllTimeStreak) bestAllTimeStreak = longest;
    });

    const level = Math.floor(totalXP / 250) + 1;
    const xpIntoLevel = totalXP % 250;
    const levelPct = Math.round((xpIntoLevel / 250) * 100);

    return { totalXP, totalCheckins, bestCurrentStreak, bestAllTimeStreak, level, xpIntoLevel, levelPct };
  }, [habits, todayStr]);

  const analyticsData = useMemo(() => {
    const days30 = [];
    let totalCompleted30 = 0;
    let totalPossible30 = 0;
    let perfectDays = 0;

    for (let i = 29; i >= 0; i--) {
      const dStr = addDays(todayStr, -i);
      let done = 0;
      let possible = 0;
      activeHabits.forEach((h) => {
        if (isHabitRestOnDate(h, dStr)) return;
        possible += 1;
        if (isHabitDoneOnDate(h, dStr)) done += 1;
      });
      const rate = possible > 0 ? Math.round((done / possible) * 100) : 0;
      if (possible > 0 && done === possible) perfectDays += 1;
      totalCompleted30 += done;
      totalPossible30 += possible;
      days30.push({
        date: dStr,
        label: formatDisplayDate(dStr, { month: 'short', day: 'numeric' }),
        rate,
        done,
        possible,
      });
    }

    const consistency30 = totalPossible30 > 0 ? Math.round((totalCompleted30 / totalPossible30) * 100) : 0;
    const last7Avg = Math.round(days30.slice(-7).reduce((s, d) => s + d.rate, 0) / 7);
    const prev7Avg = Math.round(days30.slice(-14, -7).reduce((s, d) => s + d.rate, 0) / 7);
    const weekDelta = last7Avg - prev7Avg;

    const dowBuckets = [
      { day: 'Sun', sum: 0, count: 0 },
      { day: 'Mon', sum: 0, count: 0 },
      { day: 'Tue', sum: 0, count: 0 },
      { day: 'Wed', sum: 0, count: 0 },
      { day: 'Thu', sum: 0, count: 0 },
      { day: 'Fri', sum: 0, count: 0 },
      { day: 'Sat', sum: 0, count: 0 },
    ];
    days30.forEach((d) => {
      const dow = parseLocalDate(d.date).getDay();
      dowBuckets[dow].sum += d.rate;
      dowBuckets[dow].count += 1;
    });
    const orderedDow =
      settings.weekStartsOn === 'monday'
        ? [...dowBuckets.slice(1), dowBuckets[0]]
        : dowBuckets;
    const bestDayChart = orderedDow.map((b) => ({
      day: b.day,
      rate: b.count > 0 ? Math.round(b.sum / b.count) : 0,
    }));

    const categoryStats = CATEGORIES.filter((c) => c !== 'All')
      .map((cat) => {
        const catHabits = activeHabits.filter((h) => h.category === cat);
        if (catHabits.length === 0) return null;
        let done = 0;
        let possible = 0;
        for (let i = 0; i < 30; i++) {
          const dStr = addDays(todayStr, -i);
          catHabits.forEach((h) => {
            if (isHabitRestOnDate(h, dStr)) return;
            possible += 1;
            if (isHabitDoneOnDate(h, dStr)) done += 1;
          });
        }
        return {
          category: cat,
          count: catHabits.length,
          rate: possible > 0 ? Math.round((done / possible) * 100) : 0,
        };
      })
      .filter(Boolean);

    const timeStats = TIME_GROUPS.map((grp) => {
      const grpHabits = activeHabits.filter((h) => h.timeOfDay === grp);
      if (grpHabits.length === 0) return null;
      let done = 0;
      let possible = 0;
      for (let i = 0; i < 30; i++) {
        const dStr = addDays(todayStr, -i);
        grpHabits.forEach((h) => {
          if (isHabitRestOnDate(h, dStr)) return;
          possible += 1;
          if (isHabitDoneOnDate(h, dStr)) done += 1;
        });
      }
      return {
        group: grp,
        count: grpHabits.length,
        rate: possible > 0 ? Math.round((done / possible) * 100) : 0,
      };
    }).filter(Boolean);

    const moodBuckets = {
      great: { sum: 0, days: 0 },
      good: { sum: 0, days: 0 },
      okay: { sum: 0, days: 0 },
      tough: { sum: 0, days: 0 },
    };
    days30.forEach((d) => {
      const m = journal[d.date]?.mood;
      if (m && moodBuckets[m]) {
        moodBuckets[m].sum += d.rate;
        moodBuckets[m].days += 1;
      }
    });
    const moodCorrelation = MOOD_OPTIONS.map((m) => ({
      ...m,
      days: moodBuckets[m.id].days,
      avgRate: moodBuckets[m.id].days > 0 ? Math.round(moodBuckets[m.id].sum / moodBuckets[m.id].days) : 0,
    }));

    const perHabit = activeHabits.map((h) => {
      let done30 = 0;
      let possible30 = 0;
      for (let i = 0; i < 30; i++) {
        const dStr = addDays(todayStr, -i);
        if (isHabitRestOnDate(h, dStr)) continue;
        possible30 += 1;
        if (isHabitDoneOnDate(h, dStr)) done30 += 1;
      }
      const totalAll = Object.keys(h.logs || {}).filter((d) => isHabitDoneOnDate(h, d)).length;
      return {
        id: h.id,
        name: h.name,
        category: h.category,
        currentStreak: computeCurrentStreak(h, todayStr),
        longestStreak: computeLongestStreak(h, todayStr),
        rate30: possible30 > 0 ? Math.round((done30 / possible30) * 100) : 0,
        totalAll,
      };
    });

    const milestones = [
      { id: 'first', title: 'First Step', desc: 'Complete your first check-in', unlocked: xpAndStreaks.totalCheckins >= 1, icon: Zap },
      { id: 'spark', title: '7-Day Spark', desc: 'Reach a 7-day habit streak', unlocked: xpAndStreaks.bestAllTimeStreak >= 7, icon: Flame },
      { id: 'momentum', title: '14-Day Momentum', desc: 'Reach a 14-day habit streak', unlocked: xpAndStreaks.bestAllTimeStreak >= 14, icon: TrendingUp },
      { id: 'perfect', title: 'Perfect Day', desc: 'Complete 100% of active habits in a day', unlocked: perfectDays >= 1, icon: Trophy },
      { id: 'century', title: 'Century Club', desc: 'Log 100 total habit completions', unlocked: xpAndStreaks.totalCheckins >= 100, icon: Award },
      { id: 'level5', title: 'Habit Architect', desc: 'Reach Level 5 (1,000+ XP)', unlocked: xpAndStreaks.level >= 5, icon: Sparkles },
    ];

    return {
      days30,
      consistency30,
      last7Avg,
      weekDelta,
      bestDayChart,
      categoryStats,
      timeStats,
      moodCorrelation,
      perHabit,
      milestones,
    };
  }, [activeHabits, todayStr, settings.weekStartsOn, journal, xpAndStreaks]);

  const weekDates = useMemo(() => {
    const base = parseLocalDate(todayStr);
    const dayOfWeek = base.getDay();
    const diffToStart =
      settings.weekStartsOn === 'monday'
        ? dayOfWeek === 0
          ? -6
          : 1 - dayOfWeek
        : -dayOfWeek;
    const startOfWeek = addDays(todayStr, diffToStart + weekOffset * 7);
    return Array.from({ length: 7 }, (_, i) => addDays(startOfWeek, i));
  }, [todayStr, weekOffset, settings.weekStartsOn]);

  const heatmapWeeks = useMemo(() => {
    const cells = [];
    for (let i = 83; i >= 0; i--) {
      const dStr = addDays(todayStr, -i);
      let done = 0;
      const total = activeHabits.length;
      activeHabits.forEach((h) => {
        if (isHabitDoneOnDate(h, dStr)) done += 1;
      });
      const ratio = total > 0 ? done / total : 0;
      const level = ratio === 0 ? 0 : ratio <= 0.25 ? 1 : ratio <= 0.5 ? 2 : ratio <= 0.8 ? 3 : 4;
      cells.push({ date: dStr, done, total, ratio, level });
    }
    const weeks = [];
    for (let w = 0; w < 12; w++) {
      weeks.push(cells.slice(w * 7, w * 7 + 7));
    }
    return weeks;
  }, [activeHabits, todayStr]);

  const filteredHabits = useMemo(() => {
    let list = [...activeHabits];
    if (selectedCategory !== 'All') {
      list = list.filter((h) => h.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (h) => h.name.toLowerCase().includes(q) || h.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'streak') {
      list.sort((a, b) => computeCurrentStreak(b, todayStr) - computeCurrentStreak(a, todayStr));
    } else if (sortBy === 'incomplete') {
      list.sort((a, b) => Number(isHabitDoneOnDate(a, todayStr)) - Number(isHabitDoneOnDate(b, todayStr)));
    } else if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [activeHabits, selectedCategory, searchQuery, sortBy, todayStr]);

  // Deterministic string-byte size estimate (identical on SSR and client)
  const storageInfo = useMemo(() => {
    try {
      const bytes =
        JSON.stringify(habits).length +
        JSON.stringify(journal).length +
        JSON.stringify(settings).length;
      const kb = (bytes / 1024).toFixed(1);
      const pct = Math.min(100, Math.max(1, (bytes / (5 * 1024 * 1024)) * 100));
      return { kb, pct: pct.toFixed(2) };
    } catch {
      return { kb: '0.0', pct: '0.1' };
    }
  }, [habits, journal, settings]);

  // ==========================================================================
  // HABIT & JOURNAL MUTATIONS
  // ==========================================================================

  const toggleHabitBoolean = (habitId, dateStr) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const logs = { ...(h.logs || {}) };
        const wasDone = isHabitDoneOnDate(h, dateStr);
        if (wasDone) {
          delete logs[dateStr];
        } else {
          logs[dateStr] = h.type === 'quantifiable' ? h.target : true;
          if (settings.soundEnabled) playCompletionChime();
        }
        return { ...h, logs };
      })
    );
  };

  const stepHabitValue = (habitId, dateStr, delta) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const logs = { ...(h.logs || {}) };
        const current = getHabitNumericValue(h, dateStr);
        const nextVal = Math.max(0, current + delta);
        if (nextVal === 0) {
          delete logs[dateStr];
        } else {
          logs[dateStr] = nextVal;
          if (current < h.target && nextVal >= h.target && settings.soundEnabled) {
            playCompletionChime();
          }
        }
        return { ...h, logs };
      })
    );
  };

  const toggleRestDay = (habitId, dateStr) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const logs = { ...(h.logs || {}) };
        if (logs[dateStr] === 'rest') {
          delete logs[dateStr];
          showToast('Rest Day removed');
        } else {
          logs[dateStr] = 'rest';
          showToast('Rest Day active — streak protected');
        }
        return { ...h, logs };
      })
    );
  };

  const openAddModal = () => {
    setEditingHabit(null);
    setHabitForm({
      name: '',
      category: 'Focus',
      timeOfDay: 'Morning',
      type: 'boolean',
      target: 1,
      unit: '',
      difficulty: 'Medium',
    });
    setIsHabitModalOpen(true);
  };

  const openEditModal = (habit) => {
    setEditingHabit(habit);
    setHabitForm({
      name: habit.name,
      category: habit.category,
      timeOfDay: habit.timeOfDay,
      type: habit.type,
      target: habit.target || 1,
      unit: habit.unit || '',
      difficulty: habit.difficulty || 'Medium',
    });
    setIsHabitModalOpen(true);
  };

  const saveHabitForm = (e) => {
    e.preventDefault();
    const trimmed = habitForm.name.trim();
    if (!trimmed) {
      showToast('Please enter a habit name', 'error');
      return;
    }
    const cleanTarget = habitForm.type === 'quantifiable' ? Math.max(1, Number(habitForm.target) || 1) : 1;

    if (editingHabit) {
      setHabits((prev) =>
        prev.map((h) =>
          h.id === editingHabit.id
            ? { ...h, ...habitForm, name: trimmed, target: cleanTarget }
            : h
        )
      );
      showToast('Habit updated');
    } else {
      const newHabit = {
        id: `h-${Date.now()}`,
        ...habitForm,
        name: trimmed,
        target: cleanTarget,
        archived: false,
        createdAt: todayStr,
        logs: {},
      };
      setHabits((prev) => [newHabit, ...prev]);
      showToast(`Added "${trimmed}"`);
    }
    setIsHabitModalOpen(false);
  };

  const toggleArchiveHabit = (habitId) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === habitId ? { ...h, archived: !h.archived } : h))
    );
    showToast('Updated archive status');
  };

  const deleteHabit = (habitId) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
    showToast('Habit deleted permanently');
  };

  const updateTodayJournal = (patch) => {
    setJournal((prev) => ({
      ...prev,
      [todayStr]: { ...(prev[todayStr] || { mood: '', note: '' }), ...patch },
    }));
  };

  const launchTimer = (habit) => {
    setTimerHabit(habit);
    setTimerPreset(120);
    setTimerSecondsLeft(120);
    setTimerRunning(false);
  };

  const selectTimerPreset = (sec) => {
    setTimerPreset(sec);
    setTimerSecondsLeft(sec);
    setTimerRunning(false);
  };

  const toggleLightDarkQuick = () => {
    setSettings((prev) => ({
      ...prev,
      surfaceId: isDark ? 'crisp' : 'zinc',
      mode: isDark ? 'light' : 'dark',
    }));
  };

  const handleExportJSON = () => {
    try {
      const payload = {
        app: 'Cadence',
        version: 2,
        exportedAt: new Date().toISOString(),
        settings,
        habits,
        journal,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cadence-backup-${todayStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Exported complete JSON backup');
    } catch {
      showToast('Export failed', 'error');
    }
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        const importedHabits = Array.isArray(parsed) ? parsed : parsed?.habits;
        if (!Array.isArray(importedHabits)) {
          throw new Error('Invalid');
        }
        setHabits(importedHabits);
        if (parsed.journal && typeof parsed.journal === 'object') setJournal(parsed.journal);
        if (parsed.settings && typeof parsed.settings === 'object') {
          setSettings((prev) => ({ ...prev, ...parsed.settings }));
        }
        showToast(`Imported ${importedHabits.length} habits successfully`);
      } catch {
        showToast('Invalid Cadence backup file', 'error');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleResetDemo = () => {
    const seed = createSeedData(todayStr);
    setHabits(seed.habits);
    setJournal(seed.journal);
    setSettings(DEFAULT_SETTINGS);
    setConfirmReset(false);
    showToast('Reset to fresh starter data');
  };

  const navItems = [
    { id: 'today', label: 'Today', icon: Check },
    { id: 'weekly', label: 'Weekly', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'studio', label: 'Studio', icon: Settings },
    { id: 'faq', label: 'Guide', icon: HelpCircle },
  ];

  const todayJournalEntry = journal[todayStr] || { mood: '', note: '' };
  const padClass = settings.density === 'compact' ? 'p-3' : 'p-4';

  // ==========================================================================
  // RENDER
  // ==========================================================================

  return (
    <div
      style={{ backgroundColor: surface.bg, color: surface.text }}
      className="min-h-screen flex flex-col font-sans antialiased transition-colors duration-200 selection:bg-emerald-500/20"
    >
      {/* Hidden JSON Import Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleImportJSON}
        className="hidden"
        aria-label="Import Cadence backup"
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          style={{
            backgroundColor: toast.type === 'error' ? '#dc2626' : surface.card,
            borderColor: toast.type === 'error' ? '#dc2626' : surface.border,
            color: toast.type === 'error' ? '#ffffff' : surface.text,
          }}
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium shadow-lg"
        >
          <Sparkles className="h-3.5 w-3.5" style={{ color: toast.type === 'error' ? '#fff' : accent.primary }} />
          <span>{toast.message}</span>
        </div>
      )}

      {/* ================================================================== */}
      {/* TOP HEADER & DESKTOP NAVIGATION                                    */}
      {/* ================================================================== */}
      <header
        style={{ backgroundColor: surface.headerBg, borderColor: surface.border }}
        className="sticky top-0 z-30 border-b backdrop-blur-md transition-colors"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-3 py-3">
            {/* Brand */}
            <div className="flex items-center gap-3 min-w-0">
              <CadenceLogo accent={accent} />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-base sm:text-lg font-bold tracking-tight">Cadence</span>
                </div>
                <time dateTime={todayStr} className="block truncate text-[11px] opacity-60">
                  {hasHydrated
                    ? formatDisplayDate(todayStr, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })
                    : 'Daily Habit Tracker'}
                </time>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1 rounded-xl p-1" style={{ backgroundColor: surface.mutedBg }}>
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    style={
                      active
                        ? { backgroundColor: surface.card, color: surface.text, boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }
                        : { color: surface.text }
                    }
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      active ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" style={active ? { color: accent.primary } : undefined} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLightDarkQuick}
                style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                className="flex h-9 w-9 items-center justify-center rounded-xl border transition-opacity hover:opacity-80 cursor-pointer"
                aria-label="Toggle Light or Dark Mode"
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={openAddModal}
                style={{ backgroundColor: accent.primary, color: accent.primaryText }}
                className="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold shadow-sm transition-transform active:scale-95 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">New Habit</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* MAIN CONTENT AREA                                                  */}
      {/* ================================================================== */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-6">
        {/* ================================================================ */}
        {/* TAB 1: TODAY                                                     */}
        {/* ================================================================ */}
        {activeTab === 'today' && (
          <div className="space-y-6">
            {/* Greeting & XP Level Banner */}
            <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                    {greetingText}, {settings.userName || 'Friend'}
                  </h1>
                  <p className="text-xs sm:text-sm opacity-70">{settings.motto}</p>
                  {settings.showQuote && (
                    <p className="pt-1 text-xs italic opacity-55">&ldquo;{dailyQuote}&rdquo;</p>
                  )}
                </div>
                <div
                  style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                  className="flex flex-col gap-1.5 rounded-xl border p-3.5 min-w-[210px]"
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Trophy className="h-3.5 w-3.5" style={{ color: accent.primary }} />
                      Level {xpAndStreaks.level}
                    </span>
                    <span className="opacity-70">{xpAndStreaks.totalXP} XP</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: surface.border }}>
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${xpAndStreaks.levelPct}%`, backgroundColor: accent.primary }}
                    />
                  </div>
                  <span className="text-[11px] opacity-60">
                    {250 - xpAndStreaks.xpIntoLevel} XP to Level {xpAndStreaks.level + 1}
                  </span>
                </div>
              </div>
            </section>

            {/* 4-Card KPI Strip */}
            <section aria-label="Key Performance Metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <article style={cardStyle} className="rounded-2xl border p-4 shadow-2xs">
                <div className="flex items-center justify-between text-xs opacity-65">
                  <span>Today&apos;s Progress</span>
                  <Target className="h-4 w-4" style={{ color: accent.primary }} />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold tracking-tight">{todayStats.pct}%</span>
                  <span className="text-xs opacity-60">
                    {todayStats.completed}/{Math.max(0, todayStats.total - todayStats.rested)} done
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: surface.mutedBg }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${todayStats.pct}%`, backgroundColor: accent.primary }}
                  />
                </div>
              </article>

              <article style={cardStyle} className="rounded-2xl border p-4 shadow-2xs">
                <div className="flex items-center justify-between text-xs opacity-65">
                  <span>Active Streak</span>
                  <Flame className="h-4 w-4 text-orange-500" />
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold tracking-tight">{xpAndStreaks.bestCurrentStreak}</span>
                  <span className="text-xs opacity-60">days</span>
                </div>
                <p className="mt-2 text-[11px] opacity-60">Best all-time: {xpAndStreaks.bestAllTimeStreak}d</p>
              </article>

              <article style={cardStyle} className="rounded-2xl border p-4 shadow-2xs">
                <div className="flex items-center justify-between text-xs opacity-65">
                  <span>30-Day Consistency</span>
                  <TrendingUp className="h-4 w-4" style={{ color: accent.primary }} />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold tracking-tight">{analyticsData.consistency30}%</span>
                  <span
                    className={`text-[11px] font-semibold ${
                      analyticsData.weekDelta >= 0 ? 'text-emerald-500' : 'text-rose-500'
                    }`}
                  >
                    {analyticsData.weekDelta >= 0 ? `+${analyticsData.weekDelta}%` : `${analyticsData.weekDelta}%`} vs last wk
                  </span>
                </div>
                <p className="mt-2 text-[11px] opacity-60">7-day avg: {analyticsData.last7Avg}%</p>
              </article>

              <article style={cardStyle} className="rounded-2xl border p-4 shadow-2xs">
                <div className="flex items-center justify-between text-xs opacity-65">
                  <span>Total Check-ins</span>
                  <Award className="h-4 w-4" style={{ color: accent.primary }} />
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold tracking-tight">{xpAndStreaks.totalCheckins}</span>
                  <span className="text-xs opacity-60">logged</span>
                </div>
                <p className="mt-2 text-[11px] opacity-60">
                  {todayStats.rested > 0 ? `${todayStats.rested} Rest Day active` : 'Zero missed rest freezes'}
                </p>
              </article>
            </section>

            {/* Daily Mood & Micro-Journal Bar */}
            <section style={cardStyle} className="rounded-2xl border p-4 shadow-2xs">
              <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                <div className="flex items-center gap-2 shrink-0">
                  <Heart className="h-4 w-4" style={{ color: accent.primary }} />
                  <span className="text-xs font-semibold">Daily Check-in:</span>
                  <div className="flex items-center gap-1.5">
                    {MOOD_OPTIONS.map((m) => {
                      const MIcon = m.icon;
                      const selected = todayJournalEntry.mood === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => updateTodayJournal({ mood: m.id })}
                          style={
                            selected
                              ? { backgroundColor: accent.softBg, borderColor: accent.primary, color: accent.softText }
                              : { backgroundColor: surface.mutedBg, borderColor: 'transparent' }
                          }
                          className="flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer"
                        >
                          <MIcon className="h-3.5 w-3.5" style={{ color: m.color }} />
                          <span className="hidden sm:inline">{m.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <input
                  type="text"
                  value={todayJournalEntry.note || ''}
                  onChange={(e) => updateTodayJournal({ note: e.target.value })}
                  placeholder="Quick daily reflection or intention (saved locally)..."
                  style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                  className="w-full flex-1 rounded-xl border px-3 py-2 text-xs outline-none focus:ring-2"
                />
              </div>
            </section>

            {/* Search, Category Filter & Sort Toolbar */}
            <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      style={
                        active
                          ? { backgroundColor: accent.primary, color: accent.primaryText }
                          : { backgroundColor: surface.card, borderColor: surface.border }
                      }
                      className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        active ? '' : 'border opacity-75 hover:opacity-100'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <div className="relative flex-1 sm:w-48">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-50" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search habits..."
                    style={{ backgroundColor: surface.card, borderColor: surface.border }}
                    className="w-full rounded-xl border pl-8 pr-3 py-1.5 text-xs outline-none"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort habits"
                  style={{ backgroundColor: surface.card, borderColor: surface.border }}
                  className="rounded-xl border px-2.5 py-1.5 text-xs font-medium outline-none cursor-pointer"
                >
                  <option value="default">Sort: Default</option>
                  <option value="incomplete">Incomplete First</option>
                  <option value="streak">Highest Streak</option>
                  <option value="name">A – Z</option>
                </select>
              </div>
            </section>

            {/* Time-of-Day Grouped Habit Cards */}
            {filteredHabits.length === 0 ? (
              <div style={cardStyle} className="rounded-2xl border p-10 text-center">
                <p className="text-sm font-semibold">
                  {activeHabits.length === 0 ? 'No habits yet.' : 'No habits match your current filter.'}
                </p>
                <p className="mt-1 text-xs opacity-65">
                  {activeHabits.length === 0
                    ? 'Your slate is clean. Create your first habit to begin tracking.'
                    : 'Try switching categories or create a new habit to get started.'}
                </p>
                <button
                  type="button"
                  onClick={openAddModal}
                  style={{ backgroundColor: accent.primary, color: accent.primaryText }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Create Habit
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {TIME_GROUPS.map((group) => {
                  const groupHabits = filteredHabits.filter((h) => h.timeOfDay === group);
                  if (groupHabits.length === 0) return null;
                  const collapsed = Boolean(collapsedGroups[group]);
                  const doneCount = groupHabits.filter((h) => isHabitDoneOnDate(h, todayStr)).length;

                  return (
                    <section key={group} className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => setCollapsedGroups((prev) => ({ ...prev, [group]: !prev[group] }))}
                        className="flex w-full items-center justify-between text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-2">
                          <h2 className="text-xs font-bold uppercase tracking-wider opacity-70">{group}</h2>
                          <span
                            style={{ backgroundColor: surface.mutedBg }}
                            className="rounded-full px-2 py-0.5 text-[11px] font-semibold opacity-75"
                          >
                            {doneCount}/{groupHabits.length}
                          </span>
                        </div>
                        {collapsed ? (
                          <ChevronDown className="h-4 w-4 opacity-50 group-hover:opacity-100" />
                        ) : (
                          <ChevronUp className="h-4 w-4 opacity-50 group-hover:opacity-100" />
                        )}
                      </button>

                      {!collapsed && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {groupHabits.map((habit) => {
                            const done = isHabitDoneOnDate(habit, todayStr);
                            const rested = isHabitRestOnDate(habit, todayStr);
                            const streak = computeCurrentStreak(habit, todayStr);
                            const currentVal = getHabitNumericValue(habit, todayStr);

                            return (
                              <article
                                key={habit.id}
                                style={{
                                  backgroundColor: surface.card,
                                  borderColor: done ? accent.border : surface.border,
                                }}
                                className={`flex flex-col justify-between gap-3 rounded-2xl border ${padClass} shadow-2xs transition-all`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex items-start gap-3 min-w-0">
                                    <button
                                      type="button"
                                      onClick={() => toggleHabitBoolean(habit.id, todayStr)}
                                      aria-label={`Mark ${habit.name} as ${done ? 'incomplete' : 'complete'}`}
                                      style={
                                        done
                                          ? { backgroundColor: accent.primary, borderColor: accent.primary, color: accent.primaryText }
                                          : { borderColor: surface.border, backgroundColor: surface.mutedBg }
                                      }
                                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border transition-all active:scale-90 cursor-pointer"
                                    >
                                      {done && <Check className="h-4 w-4 stroke-[2.8]" />}
                                    </button>

                                    <div className="min-w-0">
                                      <h3 className={`text-sm font-semibold leading-snug ${done ? 'line-through opacity-60' : ''}`}>
                                        {habit.name}
                                      </h3>
                                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                                        <span
                                          style={{ backgroundColor: surface.mutedBg }}
                                          className="rounded-md px-1.5 py-0.5 font-medium opacity-80"
                                        >
                                          {habit.category}
                                        </span>
                                        <span
                                          style={{ backgroundColor: accent.softBg, color: accent.softText }}
                                          className="rounded-md px-1.5 py-0.5 font-semibold"
                                        >
                                          +{DIFFICULTY_XP[habit.difficulty] || 20} XP
                                        </span>
                                        <span className="inline-flex items-center gap-0.5 font-semibold text-orange-500">
                                          <Flame className="h-3 w-3" /> {streak}d
                                        </span>
                                        {rested && (
                                          <span className="inline-flex items-center gap-0.5 rounded-md bg-sky-500/15 px-1.5 py-0.5 font-semibold text-sky-500">
                                            <Coffee className="h-3 w-3" /> Rest Day
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => launchTimer(habit)}
                                      style={{ backgroundColor: surface.mutedBg }}
                                      className="flex h-7 w-7 items-center justify-center rounded-lg opacity-75 hover:opacity-100 cursor-pointer"
                                      title="Launch 2-Minute / Pomodoro Timer"
                                      aria-label={`Start focus timer for ${habit.name}`}
                                    >
                                      <Clock className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => toggleRestDay(habit.id, todayStr)}
                                      style={{ backgroundColor: rested ? 'rgba(14,165,233,0.18)' : surface.mutedBg }}
                                      className="flex h-7 w-7 items-center justify-center rounded-lg opacity-75 hover:opacity-100 cursor-pointer"
                                      title="Toggle Rest Day (Protects Streak)"
                                      aria-label={`Toggle rest day for ${habit.name}`}
                                    >
                                      <Coffee className={`h-3.5 w-3.5 ${rested ? 'text-sky-500' : ''}`} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => openEditModal(habit)}
                                      style={{ backgroundColor: surface.mutedBg }}
                                      className="flex h-7 w-7 items-center justify-center rounded-lg opacity-75 hover:opacity-100 cursor-pointer"
                                      title="Edit Habit"
                                      aria-label={`Edit ${habit.name}`}
                                    >
                                      <Edit3 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>

                                {habit.type === 'quantifiable' && (
                                  <div className="flex items-center justify-between gap-3 pt-1">
                                    <div className="flex-1">
                                      <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: surface.mutedBg }}>
                                        <div
                                          className="h-full rounded-full transition-all duration-300"
                                          style={{
                                            width: `${Math.min(100, Math.round((currentVal / (habit.target || 1)) * 100))}%`,
                                            backgroundColor: accent.primary,
                                          }}
                                        />
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => stepHabitValue(habit.id, todayStr, -1)}
                                        style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                                        className="flex h-7 w-7 items-center justify-center rounded-lg border cursor-pointer"
                                        aria-label="Decrease value"
                                      >
                                        <Minus className="h-3.5 w-3.5" />
                                      </button>
                                      <span className="min-w-[60px] text-center text-xs font-semibold tabular-nums">
                                        {currentVal}/{habit.target} {habit.unit}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => stepHabitValue(habit.id, todayStr, 1)}
                                        style={{ backgroundColor: accent.softBg, color: accent.softText, borderColor: accent.border }}
                                        className="flex h-7 w-7 items-center justify-center rounded-lg border cursor-pointer"
                                        aria-label="Increase value"
                                      >
                                        <Plus className="h-3.5 w-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </article>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 2: WEEKLY GRID & 12-WEEK HEATMAP                             */}
        {/* ================================================================ */}
        {activeTab === 'weekly' && (
          <div className="space-y-6">
            <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h1 className="text-lg font-bold tracking-tight">Weekly Habit Matrix</h1>
                  <p className="text-xs opacity-65">
                    {formatDisplayDate(weekDates[0], { month: 'short', day: 'numeric' })} –{' '}
                    {formatDisplayDate(weekDates[6], { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setWeekOffset((w) => w - 1)}
                    style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                    aria-label="Previous week"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setWeekOffset(0)}
                    style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                    className="rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    This Week
                  </button>
                  <button
                    type="button"
                    onClick={() => setWeekOffset((w) => Math.min(0, w + 1))}
                    disabled={weekOffset >= 0}
                    style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40 cursor-pointer"
                    aria-label="Next week"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <thead>
                    <tr className="border-b" style={{ borderColor: surface.border }}>
                      <th className="py-2.5 pr-4 text-xs font-semibold opacity-65">Habit</th>
                      {weekDates.map((dStr) => {
                        const isToday = dStr === todayStr;
                        return (
                          <th key={dStr} className="py-2.5 text-center text-xs font-semibold">
                            <span className="block opacity-60">
                              {formatDisplayDate(dStr, { weekday: 'short' })}
                            </span>
                            <span
                              style={isToday ? { backgroundColor: accent.primary, color: accent.primaryText } : undefined}
                              className={`mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] ${
                                isToday ? 'font-bold' : 'opacity-80'
                              }`}
                            >
                              {parseLocalDate(dStr).getDate()}
                            </span>
                          </th>
                        );
                      })}
                      <th className="py-2.5 pl-3 text-right text-xs font-semibold opacity-65">Streak</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeHabits.map((h) => (
                      <tr key={h.id} className="border-b last:border-b-0" style={{ borderColor: surface.border }}>
                        <td className="py-3 pr-4">
                          <span className="block text-xs sm:text-sm font-semibold">{h.name}</span>
                          <span className="text-[11px] opacity-55">{h.category}</span>
                        </td>
                        {weekDates.map((dStr) => {
                          const done = isHabitDoneOnDate(h, dStr);
                          const rested = isHabitRestOnDate(h, dStr);
                          const isFuture = dStr > todayStr;
                          return (
                            <td key={dStr} className="py-3 text-center">
                              <button
                                type="button"
                                disabled={isFuture}
                                onClick={() => toggleHabitBoolean(h.id, dStr)}
                                aria-label={`Toggle ${h.name} on ${dStr}`}
                                style={
                                  done
                                    ? { backgroundColor: accent.primary, color: accent.primaryText }
                                    : rested
                                    ? { backgroundColor: 'rgba(14,165,233,0.18)', color: '#0ea5e9' }
                                    : { backgroundColor: surface.mutedBg }
                                }
                                className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl transition-transform active:scale-90 disabled:opacity-30 cursor-pointer"
                              >
                                {done ? (
                                  <Check className="h-4 w-4 stroke-[2.5]" />
                                ) : rested ? (
                                  <Coffee className="h-3.5 w-3.5" />
                                ) : null}
                              </button>
                            </td>
                          );
                        })}
                        <td className="py-3 pl-3 text-right text-xs font-bold text-orange-500">
                          {computeCurrentStreak(h, todayStr)}d
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-base font-bold tracking-tight">12-Week Consistency Heatmap</h2>
                  <p className="text-xs opacity-65">
                    {hoveredHeatDay
                      ? `${formatDisplayDate(hoveredHeatDay.date, { weekday: 'short', month: 'short', day: 'numeric' })}: ${hoveredHeatDay.done}/${hoveredHeatDay.total} habits completed`
                      : 'Hover or tap any square to inspect your daily completion density.'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] opacity-70">
                  <span>Less</span>
                  {accent.heat.map((color, idx) => (
                    <span
                      key={idx}
                      style={{ backgroundColor: color }}
                      className="h-3 w-3 rounded-xs"
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>

              <div className="overflow-x-auto pb-2">
                <div className="grid grid-cols-12 gap-1.5 min-w-[480px]">
                  {heatmapWeeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-1.5">
                      {week.map((cell) => (
                        <button
                          key={cell.date}
                          type="button"
                          onMouseEnter={() => setHoveredHeatDay(cell)}
                          onFocus={() => setHoveredHeatDay(cell)}
                          onClick={() => setHoveredHeatDay(cell)}
                          style={{ backgroundColor: accent.heat[cell.level] }}
                          className="aspect-square w-full rounded-sm transition-transform hover:scale-110 cursor-pointer"
                          aria-label={`${cell.date}: ${cell.done} of ${cell.total} habits`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 3: DEEP ANALYTICS DASHBOARD                                  */}
        {/* ================================================================ */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold tracking-tight">Consistency &amp; Behavior Analytics</h1>
              <p className="text-xs opacity-65 mt-0.5">
                Computed 100% locally from your habit logs and daily mood check-ins.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <section style={cardStyle} className="lg:col-span-2 rounded-2xl border p-5 shadow-2xs">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold">30-Day Momentum</h2>
                    <p className="text-xs opacity-60">Daily habit completion percentage</p>
                  </div>
                  <span
                    style={{ backgroundColor: accent.softBg, color: accent.softText }}
                    className="rounded-full px-2.5 py-1 text-xs font-bold"
                  >
                    {analyticsData.consistency30}% avg
                  </span>
                </div>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analyticsData.days30} margin={{ top: 5, right: 8, left: -24, bottom: 0 }}>
                      <defs>
                        <linearGradient id="cadenceAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={accent.primary} stopOpacity={0.35} />
                          <stop offset="95%" stopColor={accent.primary} stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={surface.border} vertical={false} />
                      <XAxis dataKey="label" tick={{ fontSize: 10, fill: surface.text, opacity: 0.6 }} interval={5} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: surface.text, opacity: 0.6 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: surface.card,
                          borderColor: surface.border,
                          borderRadius: '12px',
                          fontSize: '12px',
                          color: surface.text,
                        }}
                        formatter={(val) => [`${val}%`, 'Completion']}
                      />
                      <Area
                        type="monotone"
                        dataKey="rate"
                        stroke={accent.primary}
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill="url(#cadenceAreaGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>

              <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs">
                <div className="mb-4">
                  <h2 className="text-sm font-bold">Best Day of the Week</h2>
                  <p className="text-xs opacity-60">Average completion by weekday</p>
                </div>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analyticsData.bestDayChart} margin={{ top: 5, right: 4, left: -24, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={surface.border} vertical={false} />
                      <XAxis dataKey="day" tick={{ fontSize: 11, fill: surface.text, opacity: 0.7 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: surface.text, opacity: 0.6 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: surface.card,
                          borderColor: surface.border,
                          borderRadius: '12px',
                          fontSize: '12px',
                          color: surface.text,
                        }}
                        formatter={(val) => [`${val}%`, 'Avg Rate']}
                      />
                      <Bar dataKey="rate" fill={accent.primary} radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs space-y-3">
                <h2 className="text-sm font-bold">Category Balance (30d)</h2>
                {analyticsData.categoryStats.map((c) => (
                  <div key={c.category} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium">{c.category}</span>
                      <span className="font-semibold opacity-75">{c.rate}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: surface.mutedBg }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${c.rate}%`, backgroundColor: accent.primary }}
                      />
                    </div>
                  </div>
                ))}
              </section>

              <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs space-y-3">
                <h2 className="text-sm font-bold">Time-of-Day Performance</h2>
                {analyticsData.timeStats.map((t) => (
                  <div key={t.group} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium">{t.group}</span>
                      <span className="font-semibold opacity-75">{t.rate}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: surface.mutedBg }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${t.rate}%`, backgroundColor: accent.primary }}
                      />
                    </div>
                  </div>
                ))}
              </section>

              <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs space-y-3">
                <h2 className="text-sm font-bold">Mood vs. Completion</h2>
                <div className="grid grid-cols-2 gap-2.5">
                  {analyticsData.moodCorrelation.map((m) => {
                    const MIcon = m.icon;
                    return (
                      <div
                        key={m.id}
                        style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                        className="rounded-xl border p-3"
                      >
                        <div className="flex items-center gap-1.5 text-xs font-semibold">
                          <MIcon className="h-3.5 w-3.5" style={{ color: m.color }} />
                          <span>{m.label}</span>
                        </div>
                        <div className="mt-1.5 text-lg font-bold">{m.days > 0 ? `${m.avgRate}%` : '—'}</div>
                        <div className="text-[11px] opacity-60">{m.days} {m.days === 1 ? 'day' : 'days'}</div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs">
              <h2 className="text-sm font-bold mb-3">Per-Habit Performance</h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b opacity-65" style={{ borderColor: surface.border }}>
                      <th className="py-2 pr-3 font-semibold">Habit</th>
                      <th className="py-2 px-3 font-semibold">Category</th>
                      <th className="py-2 px-3 font-semibold text-right">Current</th>
                      <th className="py-2 px-3 font-semibold text-right">Best</th>
                      <th className="py-2 px-3 font-semibold text-right">30d Rate</th>
                      <th className="py-2 pl-3 font-semibold text-right">All-Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analyticsData.perHabit.map((row) => (
                      <tr key={row.id} className="border-b last:border-b-0" style={{ borderColor: surface.border }}>
                        <td className="py-2.5 pr-3 font-semibold">{row.name}</td>
                        <td className="py-2.5 px-3 opacity-75">{row.category}</td>
                        <td className="py-2.5 px-3 text-right font-semibold text-orange-500">{row.currentStreak}d</td>
                        <td className="py-2.5 px-3 text-right opacity-80">{row.longestStreak}d</td>
                        <td className="py-2.5 px-3 text-right font-bold" style={{ color: accent.primary }}>{row.rate30}%</td>
                        <td className="py-2.5 pl-3 text-right opacity-80">{row.totalAll}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs">
              <h2 className="text-sm font-bold mb-3">Milestone Achievements</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {analyticsData.milestones.map((ms) => {
                  const MsIcon = ms.icon;
                  return (
                    <div
                      key={ms.id}
                      style={{
                        backgroundColor: ms.unlocked ? accent.softBg : surface.mutedBg,
                        borderColor: ms.unlocked ? accent.border : surface.border,
                      }}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 ${
                        ms.unlocked ? 'opacity-100' : 'opacity-50 grayscale'
                      }`}
                    >
                      <div
                        style={{
                          backgroundColor: ms.unlocked ? accent.primary : surface.card,
                          color: ms.unlocked ? accent.primaryText : surface.text,
                        }}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      >
                        <MsIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold">{ms.title}</div>
                        <div className="text-[11px] opacity-75">{ms.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 4: SETTINGS & PERSONALIZATION STUDIO                         */}
        {/* ================================================================ */}
        {activeTab === 'studio' && (
          <div className="mx-auto max-w-4xl space-y-6">
            <div>
              <h1 className="text-xl font-bold tracking-tight">Settings &amp; Personalization Studio</h1>
              <p className="text-xs opacity-65 mt-0.5">
                Tailor Cadence&apos;s identity, classy color palette, surface paper, and local storage preferences.
              </p>
            </div>

            <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs space-y-4">
              <h2 className="text-sm font-bold flex items-center gap-2">
                <Sliders className="h-4 w-4" style={{ color: accent.primary }} /> Personal Identity
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold opacity-75">Welcome Name</span>
                  <input
                    type="text"
                    value={settings.userName}
                    onChange={(e) => setSettings((s) => ({ ...s, userName: e.target.value }))}
                    placeholder="Your name"
                    style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                    className="w-full rounded-xl border px-3 py-2 text-xs outline-none"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold opacity-75">Personal Motto</span>
                  <input
                    type="text"
                    value={settings.motto}
                    onChange={(e) => setSettings((s) => ({ ...s, motto: e.target.value }))}
                    placeholder="Your guiding principle"
                    style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                    className="w-full rounded-xl border px-3 py-2 text-xs outline-none"
                  />
                </label>
              </div>
            </section>

            <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs space-y-3">
              <h2 className="text-sm font-bold">Classy Accent Palette</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {Object.values(ACCENT_PALETTES).map((pal) => {
                  const selected = settings.accentId === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => setSettings((s) => ({ ...s, accentId: pal.id }))}
                      style={{
                        backgroundColor: selected ? accent.softBg : surface.mutedBg,
                        borderColor: selected ? accent.primary : surface.border,
                      }}
                      className="flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all cursor-pointer"
                    >
                      <span
                        style={{ backgroundColor: pal.swatch }}
                        className="h-5 w-5 shrink-0 rounded-full ring-2 ring-white/30"
                      />
                      <span className="text-xs font-semibold">{pal.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs space-y-3">
              <h2 className="text-sm font-bold">Background &amp; Surface Paper</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {Object.values(SURFACE_THEMES).map((th) => {
                  const selected = settings.surfaceId === th.id;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => setSettings((s) => ({ ...s, surfaceId: th.id, mode: th.mode }))}
                      style={{
                        backgroundColor: th.bg,
                        color: th.text,
                        borderColor: selected ? accent.primary : th.border,
                      }}
                      className="flex flex-col gap-2 rounded-xl border-2 p-3 text-left transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">{th.name}</span>
                        <span className="text-[10px] uppercase opacity-65">{th.mode}</span>
                      </div>
                      <div className="flex gap-1.5">
                        <span className="h-2.5 w-8 rounded-full" style={{ backgroundColor: th.card, border: `1px solid ${th.border}` }} />
                        <span className="h-2.5 w-5 rounded-full" style={{ backgroundColor: th.mutedBg }} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs space-y-4">
              <h2 className="text-sm font-bold">Preferences</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div style={{ backgroundColor: surface.mutedBg }} className="flex items-center justify-between rounded-xl p-3">
                  <span className="font-semibold">Card Density</span>
                  <div className="flex gap-1">
                    {['cozy', 'compact'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSettings((s) => ({ ...s, density: d }))}
                        style={settings.density === d ? { backgroundColor: accent.primary, color: accent.primaryText } : undefined}
                        className="rounded-lg px-2.5 py-1 capitalize font-semibold cursor-pointer"
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ backgroundColor: surface.mutedBg }} className="flex items-center justify-between rounded-xl p-3">
                  <span className="font-semibold">Week Starts On</span>
                  <div className="flex gap-1">
                    {['monday', 'sunday'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSettings((s) => ({ ...s, weekStartsOn: d }))}
                        style={settings.weekStartsOn === d ? { backgroundColor: accent.primary, color: accent.primaryText } : undefined}
                        className="rounded-lg px-2.5 py-1 capitalize font-semibold cursor-pointer"
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSettings((s) => ({ ...s, showQuote: !s.showQuote }))}
                  style={{ backgroundColor: surface.mutedBg }}
                  className="flex items-center justify-between rounded-xl p-3 font-semibold cursor-pointer"
                >
                  <span>Daily Motivation Quote</span>
                  <span style={{ color: settings.showQuote ? accent.primary : undefined }}>
                    {settings.showQuote ? 'On' : 'Off'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSettings((s) => ({ ...s, soundEnabled: !s.soundEnabled }))}
                  style={{ backgroundColor: surface.mutedBg }}
                  className="flex items-center justify-between rounded-xl p-3 font-semibold cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    {settings.soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                    Completion Chime
                  </span>
                  <span style={{ color: settings.soundEnabled ? accent.primary : undefined }}>
                    {settings.soundEnabled ? 'On' : 'Off'}
                  </span>
                </button>
              </div>
            </section>

            <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold">Local Storage &amp; Backups</h2>
                <span className="text-xs opacity-65">{storageInfo.kb} KB used ({storageInfo.pct}% of 5 MB)</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: surface.mutedBg }}>
                <div className="h-full rounded-full" style={{ width: `${Math.max(2, Number(storageInfo.pct))}%`, backgroundColor: accent.primary }} />
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleExportJSON}
                  style={{ backgroundColor: accent.primary, color: accent.primaryText }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" /> Export JSON Backup
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" /> Import JSON Backup
                </button>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-500 cursor-pointer"
                  >
                    <RotateCw className="h-3.5 w-3.5" /> Reset Starter Data
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetDemo}
                      className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      style={{ backgroundColor: surface.mutedBg }}
                      className="rounded-xl px-3 py-2 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </section>

            {archivedHabits.length > 0 && (
              <section style={cardStyle} className="rounded-2xl border p-5 shadow-2xs space-y-3">
                <h2 className="text-sm font-bold flex items-center gap-2">
                  <Archive className="h-4 w-4 opacity-70" /> Archived Habits ({archivedHabits.length})
                </h2>
                <div className="space-y-2">
                  {archivedHabits.map((h) => (
                    <div
                      key={h.id}
                      style={{ backgroundColor: surface.mutedBg }}
                      className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-semibold">{h.name}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleArchiveHabit(h.id)}
                          style={{ color: accent.primary }}
                          className="font-semibold hover:underline cursor-pointer"
                        >
                          Restore
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteHabit(h.id)}
                          className="font-semibold text-rose-500 hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 5: GUIDE & FAQ (AEO / GEO / SEO)                             */}
        {/* ================================================================ */}
        {activeTab === 'faq' && (
          <div className="mx-auto max-w-3xl space-y-6">
            <section style={cardStyle} className="rounded-2xl border p-6 shadow-2xs">
              <span
                style={{ backgroundColor: accent.softBg, color: accent.softText, borderColor: accent.border }}
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold"
              >
                <Sparkles className="h-3.5 w-3.5" /> Methodology &amp; AEO Guide
              </span>
              <h1 className="mt-3 text-xl font-bold tracking-tight">
                How Cadence Turns Daily Intentions Into Automatic Routines
              </h1>
              <p className="mt-2 text-sm leading-relaxed opacity-75">
                <strong>Cadence</strong> combines local-first data privacy with behavioral science—pairing friction-free check-ins, XP difficulty rewards, Rest Day streak protection, mood correlation analytics, and a 2-Minute Rule / Pomodoro Focus Timer inside a customizable studio workspace.
              </p>
            </section>

            <section aria-label="Frequently Asked Questions" className="space-y-2.5">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <article key={item.id} style={cardStyle} className="rounded-2xl border overflow-hidden shadow-2xs">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-semibold cursor-pointer"
                    >
                      <span>{item.question}</span>
                      {isOpen ? <ChevronUp className="h-4 w-4 shrink-0 opacity-60" /> : <ChevronDown className="h-4 w-4 shrink-0 opacity-60" />}
                    </button>
                    {isOpen && (
                      <div className="border-t px-4 py-3 text-xs sm:text-sm leading-relaxed opacity-75" style={{ borderColor: surface.border }}>
                        {item.answer}
                      </div>
                    )}
                  </article>
                );
              })}
            </section>
          </div>
        )}
      </main>

      {/* ================================================================== */}
      {/* FOOTER (Visible on Desktop & Mobile above Bottom Tab Bar)          */}
      {/* ================================================================== */}
      <footer
        style={{ borderColor: surface.border }}
        className="mt-auto border-t py-4 pb-20 md:pb-4 text-xs opacity-75"
      >
        <div className="mx-auto flex flex-col sm:flex-row max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
            100% Local-First Privacy — All data stays on your device.
          </span>
          <span>
            Designed by{' '}
            <a
              href="https://vetrisuriya.in/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: accent.primary }}
              className="font-semibold underline-offset-4 hover:underline"
            >
              Vetri Suriya
            </a>
          </span>
        </div>
      </footer>

      {/* ================================================================== */}
      {/* MOBILE BOTTOM TAB BAR                                              */}
      {/* ================================================================== */}
      <nav
        aria-label="Mobile Navigation"
        style={{ backgroundColor: surface.headerBg, borderColor: surface.border }}
        className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t backdrop-blur-md px-2 py-2 md:hidden"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              style={{ color: active ? accent.primary : surface.text }}
              className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[10px] font-semibold cursor-pointer ${
                active ? 'opacity-100' : 'opacity-60'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ================================================================== */}
      {/* ADD / EDIT HABIT MODAL                                             */}
      {/* ================================================================== */}
      {isHabitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={editingHabit ? 'Edit Habit' : 'Create Habit'}
            style={cardStyle}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border p-5 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold">{editingHabit ? 'Edit Habit' : 'Create New Habit'}</h2>
              <button
                type="button"
                onClick={() => setIsHabitModalOpen(false)}
                className="rounded-lg p-1 opacity-60 hover:opacity-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!editingHabit && (
              <div className="mb-4">
                <span className="block text-[11px] font-semibold uppercase tracking-wider opacity-60 mb-2">
                  Quick Templates
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.name}
                      type="button"
                      onClick={() => setHabitForm({ ...tpl })}
                      style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                      className="rounded-lg border px-2.5 py-1 text-[11px] font-medium hover:opacity-80 cursor-pointer"
                    >
                      + {tpl.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={saveHabitForm} className="space-y-3.5 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold opacity-75">Habit Name</span>
                <input
                  type="text"
                  required
                  value={habitForm.name}
                  onChange={(e) => setHabitForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Morning Walk, Write 500 Words"
                  style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                  className="w-full rounded-xl border px-3 py-2 outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-semibold opacity-75">Category</span>
                  <select
                    value={habitForm.category}
                    onChange={(e) => setHabitForm((f) => ({ ...f, category: e.target.value }))}
                    style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                    className="w-full rounded-xl border px-3 py-2 outline-none"
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold opacity-75">Time of Day</span>
                  <select
                    value={habitForm.timeOfDay}
                    onChange={(e) => setHabitForm((f) => ({ ...f, timeOfDay: e.target.value }))}
                    style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                    className="w-full rounded-xl border px-3 py-2 outline-none"
                  >
                    {TIME_GROUPS.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-semibold opacity-75">Tracking Type</span>
                  <select
                    value={habitForm.type}
                    onChange={(e) => setHabitForm((f) => ({ ...f, type: e.target.value }))}
                    style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                    className="w-full rounded-xl border px-3 py-2 outline-none"
                  >
                    <option value="boolean">Yes / No Check-in</option>
                    <option value="quantifiable">Quantifiable Goal</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-semibold opacity-75">Difficulty (XP)</span>
                  <select
                    value={habitForm.difficulty}
                    onChange={(e) => setHabitForm((f) => ({ ...f, difficulty: e.target.value }))}
                    style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                    className="w-full rounded-xl border px-3 py-2 outline-none"
                  >
                    <option value="Easy">Easy (+10 XP)</option>
                    <option value="Medium">Medium (+20 XP)</option>
                    <option value="Hard">Hard (+30 XP)</option>
                  </select>
                </label>
              </div>

              {habitForm.type === 'quantifiable' && (
                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="font-semibold opacity-75">Daily Target</span>
                    <input
                      type="number"
                      min="1"
                      value={habitForm.target}
                      onChange={(e) => setHabitForm((f) => ({ ...f, target: Number(e.target.value) }))}
                      style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                      className="w-full rounded-xl border px-3 py-2 outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-semibold opacity-75">Unit</span>
                    <input
                      type="text"
                      value={habitForm.unit}
                      onChange={(e) => setHabitForm((f) => ({ ...f, unit: e.target.value }))}
                      placeholder="pages, mins, glasses"
                      style={{ backgroundColor: surface.mutedBg, borderColor: surface.border }}
                      className="w-full rounded-xl border px-3 py-2 outline-none"
                    />
                  </label>
                </div>
              )}

              <div className="flex items-center justify-between pt-3">
                {editingHabit ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        toggleArchiveHabit(editingHabit.id);
                        setIsHabitModalOpen(false);
                      }}
                      style={{ backgroundColor: surface.mutedBg }}
                      className="inline-flex items-center gap-1 rounded-xl px-3 py-2 font-semibold cursor-pointer"
                    >
                      <Archive className="h-3.5 w-3.5" /> Archive
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteHabit(editingHabit.id);
                        setIsHabitModalOpen(false);
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-rose-500/15 px-3 py-2 font-semibold text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsHabitModalOpen(false)}
                    style={{ backgroundColor: surface.mutedBg }}
                    className="rounded-xl px-3.5 py-2 font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={{ backgroundColor: accent.primary, color: accent.primaryText }}
                    className="rounded-xl px-4 py-2 font-semibold cursor-pointer"
                  >
                    {editingHabit ? 'Save Changes' : 'Create Habit'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* 2-MINUTE RULE & POMODORO FOCUS TIMER MODAL                         */}
      {/* ================================================================== */}
      {timerHabit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Focus Micro-Timer"
            style={cardStyle}
            className="w-full max-w-sm rounded-2xl border p-6 text-center shadow-xl"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold opacity-65">Focus Timer</span>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerHabit(null);
                }}
                className="rounded-lg p-1 opacity-60 hover:opacity-100 cursor-pointer"
                aria-label="Close timer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h2 className="text-base font-bold">{timerHabit.name}</h2>

            <div className="mt-4 flex justify-center gap-1.5">
              {[
                { label: '2m Rule', sec: 120 },
                { label: '15m Sprint', sec: 900 },
                { label: '25m Deep', sec: 1500 },
              ].map((p) => (
                <button
                  key={p.sec}
                  type="button"
                  onClick={() => selectTimerPreset(p.sec)}
                  style={
                    timerPreset === p.sec
                      ? { backgroundColor: accent.primary, color: accent.primaryText }
                      : { backgroundColor: surface.mutedBg }
                  }
                  className="rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="my-6 text-5xl font-bold tracking-tight tabular-nums">
              {String(Math.floor(timerSecondsLeft / 60)).padStart(2, '0')}:
              {String(timerSecondsLeft % 60).padStart(2, '0')}
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                style={{ backgroundColor: accent.primary, color: accent.primaryText }}
                className="inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-semibold cursor-pointer"
              >
                {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSecondsLeft(timerPreset);
                }}
                style={{ backgroundColor: surface.mutedBg }}
                className="inline-flex items-center gap-1 rounded-xl px-3.5 py-2.5 text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!isHabitDoneOnDate(timerHabit, todayStr)) {
                  toggleHabitBoolean(timerHabit.id, todayStr);
                }
                setTimerRunning(false);
                setTimerHabit(null);
                showToast(`Completed "${timerHabit.name}"!`);
              }}
              style={{ borderColor: accent.border, color: accent.softText, backgroundColor: accent.softBg }}
              className="mt-4 w-full rounded-xl border py-2 text-xs font-semibold cursor-pointer"
            >
              Mark Habit Complete Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}