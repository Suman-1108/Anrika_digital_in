"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  AnimatePresence,
  easeInOut,
  type MotionValue,
} from "framer-motion";
import {
  Compass,
  Eye,
  HeartHandshake,
  Target,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  ShieldCheck,
  Zap,
  Camera,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Paintbrush,
  PenTool,
  Palette,
  Wand2,
  Heart,
} from "lucide-react";
import { EditorialStar } from "@/components/cinematic/BotanicalDecorations";
import { useViewport } from "@/hooks/useViewport";

const CORE_VALUES = [
  {
    number: "01",
    title: "Craftsmanship Over Templates",
    description:
      "We refuse sterile, cookie-cutter themes. Every layout, micro-interaction, and visual frame is custom-designed to reflect your brand's distinct stature.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Artistry Meets Performance",
    description:
      "Form honors function. We balance luxury editorial aesthetics with fast load times, clear conversion funnels, and measurable revenue outcomes.",
    icon: TrendingUp,
  },
  {
    number: "03",
    title: "Unified Studio Accountability",
    description:
      "Code, paid media, photography, and strategy live under one roof—eliminating fragmented handoffs and preserving a single artistic voice.",
    icon: Layers,
  },
  {
    number: "04",
    title: "Radical Transparency",
    description:
      "Clear timelines, honest reporting, and direct access to the strategists and creators building your brand—no vanity metrics or hidden layers.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Modern Engineering Velocity",
    description:
      "Built on Next.js, React, and modern cloud architecture so every flagship site feels responsive, resilient, and effortless across devices.",
    icon: Zap,
  },
  {
    number: "06",
    title: "Partnership & Care",
    description:
      "We treat every engagement as a long-term alliance—listening closely, adapting quickly, and standing beside your team beyond launch day.",
    icon: HeartHandshake,
  },
];

const STRATEGIC_OBJECTIVES = [
  {
    number: "01",
    title: "Engineer High-Conversion Digital Flagships",
    description:
      "Deliver bespoke business websites, e-commerce platforms, and interactive web applications engineered for speed, accessibility, and lead conversion.",
    outcomes: [
      "95+ Core Web Vitals & mobile-first ergonomics",
      "Tailored UI systems aligned with brand identity",
    ],
  },
  {
    number: "02",
    title: "Scale Brand Reach with Precision Paid Media",
    description:
      "Build full-funnel Meta and Instagram advertising ecosystems backed by conversion tracking, creative testing, and disciplined budget allocation.",
    outcomes: [
      "Data-verified Pixel & Conversion API attribution",
      "Continuous creative iteration for sustainable ROAS",
    ],
  },
  {
    number: "03",
    title: "Elevate Visual Authority Through Cinema",
    description:
      "Produce studio-grade commercial photography and 4K/8K brand films that command attention and build immediate trust across every touchpoint.",
    outcomes: [
      "Cohesive art direction across stills and motion",
      "Multi-format assets ready for web, print, and social",
    ],
  },
  {
    number: "04",
    title: "Compound Long-Term Organic Visibility",
    description:
      "Establish durable search and social authority through technical SEO, local discovery optimization, and consistent editorial storytelling.",
    outcomes: [
      "Semantic keyword architecture & local map pack growth",
      "Consistent community engagement that turns visitors into advocates",
    ],
  },
];

const HERO_SHOWCASE_CARDS = [
  {
    id: "card-1",
    title: "Bespoke Web Architecture",
    category: "Web Engineering",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=900&auto=format&fit=crop",
    xDesktop: -435,
    xTablet: -264,
    xMobile: -114,
    yArc: 36,
    rotate: -10,
    z: 1,
  },
  {
    id: "card-2",
    title: "Optical Precision",
    category: "Commercial Stills",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=900&auto=format&fit=crop",
    xDesktop: -290,
    xTablet: -176,
    xMobile: -76,
    yArc: 18,
    rotate: -6,
    z: 2,
  },
  {
    id: "card-3",
    title: "Creative Direction",
    category: "Brand Strategy",
    image:
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=900&auto=format&fit=crop",
    xDesktop: -145,
    xTablet: -88,
    xMobile: -38,
    yArc: 6,
    rotate: -3,
    z: 3,
  },
  {
    id: "card-4",
    title: "Digital Studio Craft",
    category: "Anrika Atelier",
    image: "/studio/studio-wide.jpg",
    xDesktop: 0,
    xTablet: 0,
    xMobile: 0,
    yArc: 0,
    rotate: 0,
    z: 6,
  },
  {
    id: "card-5",
    title: "Visual Design Systems",
    category: "Editorial UI/UX",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=900&auto=format&fit=crop",
    xDesktop: 145,
    xTablet: 88,
    xMobile: 38,
    yArc: 6,
    rotate: 3,
    z: 4,
  },
  {
    id: "card-6",
    title: "Motion & Cinema",
    category: "Film Production",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=900&auto=format&fit=crop",
    xDesktop: 290,
    xTablet: 176,
    xMobile: 76,
    yArc: 18,
    rotate: 6,
    z: 2,
  },
  {
    id: "card-7",
    title: "Performance Analytics",
    category: "Meta Ads & SEO",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
    xDesktop: 435,
    xTablet: 264,
    xMobile: 114,
    yArc: 36,
    rotate: 10,
    z: 1,
  },
];

const HERO_LINE_1 = ["A", "studio", "to", "craft", "your"];
const HERO_LINE_2 = ["digital", "masterpiece."];
const HERO_SUBTITLE_WORDS =
  "ANRIKA DIGITAL INNOVATION unites bespoke web engineering, Meta performance ads, and commercial cinema to help ambitious brands stand out and scale.".split(
    " "
  );

const SPLIT_WORDS_1 = ["Create,", "innovate"];
const SPLIT_WORDS_2 = ["&", "elevate", "brands"];
const SPLIT_WORDS_3 = ["with", "our", "studio."];

const STORY_HEADLINE_1 = ["Why", "we", "built"];
const STORY_HEADLINE_2 = ["Anrika", "Digital."];

const STACK_HEADLINE_WORDS = ["Powered", "by", "modern", "craft."];

const BRIDGE_LINE_1 = ["Whether", "you're", "a", "growing", "brand"];
const BRIDGE_LINE_2 = ["/", "or", "an", "established", "enterprise,"];
const BRIDGE_LINE_3 = ["Anrika", "connects", "you", "to", "world", "of", "creative", "growth."];

const BRIDGE_STACK_CARDS = [
  {
    id: "bridge-1",
    title: "Web Systems",
    category: "Architecture",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=700&auto=format&fit=crop",
    offsetX: 30,
    offsetY: -56,
    rotate: 3,
    fanX: -52,
    fanY: -36,
    fanRot: -14,
    scale: 1.04,
    z: 1,
    revealAt: 0.0,
    diagDesktop: { x: -450, y: -135, rot: -2.5 },
    diagTablet: { x: -275, y: -100, rot: -2 },
    diagMobile: { x: -125, y: -86, rot: -2 },
    gridCol: 0,
    gridRow: 1,
  },
  {
    id: "bridge-2",
    title: "Studio Cinema",
    category: "Film & Stills",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=700&auto=format&fit=crop",
    offsetX: 20,
    offsetY: -44,
    rotate: -2,
    fanX: -32,
    fanY: -30,
    fanRot: -9,
    scale: 1.01,
    z: 2,
    revealAt: 0.03,
    diagDesktop: { x: -120, y: -35, rot: 1.5 },
    diagTablet: { x: -85, y: -30, rot: 1.5 },
    diagMobile: { x: -75, y: -50, rot: 1.5 },
    gridCol: 0,
    gridRow: 0,
  },
  {
    id: "bridge-3",
    title: "Atelier Production",
    category: "Commercial Shoot",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=700&auto=format&fit=crop",
    offsetX: 10,
    offsetY: -34,
    rotate: 4,
    fanX: -12,
    fanY: -24,
    fanRot: -4,
    scale: 0.99,
    z: 3,
    revealAt: 0.06,
    diagDesktop: { x: 40, y: 20, rot: -1.5 },
    diagTablet: { x: 20, y: 12, rot: -1 },
    diagMobile: { x: -25, y: -14, rot: -1 },
    gridCol: 1,
    gridRow: 0,
  },
  {
    id: "bridge-4",
    title: "Team Strategy",
    category: "Brand Direction",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=700&auto=format&fit=crop",
    offsetX: 2,
    offsetY: -24,
    rotate: -3,
    fanX: 8,
    fanY: -18,
    fanRot: 2,
    scale: 0.97,
    z: 4,
    revealAt: 0.09,
    diagDesktop: { x: 200, y: 75, rot: 2 },
    diagTablet: { x: 125, y: 54, rot: 1.5 },
    diagMobile: { x: 25, y: 22, rot: 1.5 },
    gridCol: 2,
    gridRow: 0,
  },
  {
    id: "bridge-5",
    title: "Brand Craft",
    category: "Visual Identity",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=700&auto=format&fit=crop",
    offsetX: -4,
    offsetY: -16,
    rotate: 3,
    fanX: 26,
    fanY: -12,
    fanRot: 7,
    scale: 0.96,
    z: 5,
    revealAt: 0.12,
    diagDesktop: { x: 360, y: 130, rot: -1.5 },
    diagTablet: { x: 230, y: 96, rot: -1 },
    diagMobile: { x: 75, y: 58, rot: -1 },
    gridCol: 1,
    gridRow: 1,
  },
  {
    id: "bridge-6",
    title: "Growth Media",
    category: "Meta & SEO",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=700&auto=format&fit=crop",
    offsetX: -8,
    offsetY: -8,
    rotate: 9,
    fanX: 44,
    fanY: -2,
    fanRot: 13,
    scale: 1,
    z: 6,
    revealAt: 0.15,
    diagDesktop: { x: 500, y: 175, rot: 2 },
    diagTablet: { x: 325, y: 132, rot: 1.5 },
    diagMobile: { x: 125, y: 92, rot: 1.5 },
    gridCol: 2,
    gridRow: 1,
  },
];

const VISION_MISSION_CONTENT = {
  vision: {
    eyebrow: "04 // LOOKING FORWARD",
    title: "Our Vision",
    statement:
      "To be a defining digital creative atelier of the modern era—recognized for pioneering interactive web architecture, cinema-grade storytelling, and high-conversion marketing for ambitious brands everywhere.",
    highlight: "Setting the standard for cohesive digital craft",
  },
  mission: {
    eyebrow: "04 // DAILY COMMITMENT",
    title: "Our Mission",
    statement:
      "To empower emerging and established businesses with bespoke digital platforms, precision-targeted advertising, and evocative visual media that elevate brand prestige and drive measurable growth.",
    highlight: "Turning creative ideas into high-performing assets",
  },
} as const;

const FLOATING_CRAFT_ICONS = [
  { id: "craft-brush", icon: Paintbrush, x: 12, y: 4, rotate: -14 },
  { id: "craft-pen", icon: PenTool, x: 6, y: 46, rotate: 12 },
  { id: "craft-palette", icon: Palette, x: 56, y: 26, rotate: -6 },
  { id: "craft-target", icon: Target, x: 102, y: 48, rotate: 8 },
  { id: "craft-pencil", icon: Compass, x: 24, y: 88, rotate: -10 },
  { id: "craft-layers", icon: Layers, x: 76, y: 88, rotate: 6 },
  { id: "craft-shapes", icon: Sparkles, x: 164, y: 34, rotate: 14 },
  { id: "craft-wand", icon: Wand2, x: 152, y: 84, rotate: -12 },
];

type StackIconKey =
  | "drive"
  | "adobe"
  | "figma"
  | "nextjs"
  | "react"
  | "gemini"
  | "typescript"
  | "meta"
  | "gmail"
  | "slack"
  | "calendar"
  | "analytics"
  | "threejs"
  | "mongodb";

interface StackTileItem {
  id: string;
  name: string;
  icon: StackIconKey;
}

const STACK_ROW_1: StackTileItem[] = [
  { id: "r1-drive", name: "Google Drive", icon: "drive" },
  { id: "r1-adobe", name: "Adobe Creative Cloud", icon: "adobe" },
  { id: "r1-nextjs", name: "Next.js", icon: "nextjs" },
  { id: "r1-gmail", name: "Gmail", icon: "gmail" },
  { id: "r1-figma", name: "Figma", icon: "figma" },
  { id: "r1-gemini", name: "Google Gemini AI", icon: "gemini" },
  { id: "r1-slack", name: "Slack", icon: "slack" },
  { id: "r1-drive-2", name: "Google Drive", icon: "drive" },
  { id: "r1-adobe-2", name: "Adobe Creative Cloud", icon: "adobe" },
  { id: "r1-nextjs-2", name: "Next.js", icon: "nextjs" },
  { id: "r1-figma-2", name: "Figma", icon: "figma" },
  { id: "r1-gemini-2", name: "Google Gemini AI", icon: "gemini" },
];

const STACK_ROW_2: StackTileItem[] = [
  { id: "r2-threejs", name: "Three.js & WebGL", icon: "threejs" },
  { id: "r2-meta", name: "Meta Ads", icon: "meta" },
  { id: "r2-react", name: "React", icon: "react" },
  { id: "r2-analytics", name: "Google Analytics", icon: "analytics" },
  { id: "r2-typescript", name: "TypeScript", icon: "typescript" },
  { id: "r2-calendar", name: "Google Calendar", icon: "calendar" },
  { id: "r2-mongodb", name: "MongoDB", icon: "mongodb" },
  { id: "r2-threejs-2", name: "Three.js & WebGL", icon: "threejs" },
  { id: "r2-meta-2", name: "Meta Ads", icon: "meta" },
  { id: "r2-react-2", name: "React", icon: "react" },
  { id: "r2-analytics-2", name: "Google Analytics", icon: "analytics" },
  { id: "r2-mongodb-2", name: "MongoDB", icon: "mongodb" },
];

function renderStackIcon(icon: StackIconKey) {
  switch (icon) {
    case "drive":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <path fill="#FFC107" d="M17 6L31 6L43 27L29 27Z" />
          <path fill="#1976D2" d="M29 27L43 27L36 39L22 39Z" />
          <path fill="#4CAF50" d="M17 6L24 18L12 39L5 27Z" />
          <path fill="#0D47A1" d="M12 39L22 39L29 27L19 27Z" />
        </svg>
      );
    case "adobe":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <defs>
            <linearGradient id="ccGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF1F5A" />
              <stop offset="50%" stopColor="#FF6B00" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="40" height="40" rx="10" fill="url(#ccGrad)" />
          <path
            d="M19.5 31.5c-4.1 0-7.5-3.4-7.5-7.5s3.4-7.5 7.5-7.5c2.2 0 4.2 1 5.6 2.6l-2.3 2.1c-.8-.9-2-1.5-3.3-1.5-2.4 0-4.3 1.9-4.3 4.3s1.9 4.3 4.3 4.3c1.6 0 3-.9 3.7-2.2l5.7-9.6c1.4-2.3 3.9-3.8 6.8-3.8 4.4 0 8 3.6 8 8s-3.6 8-8 8c-2.2 0-4.2-.9-5.6-2.4l2.2-2.2c.9.9 2.1 1.4 3.4 1.4 2.6 0 4.7-2.1 4.7-4.7s-2.1-4.7-4.7-4.7c-1.7 0-3.2.9-4 2.3l-5.7 9.6c-1.3 2.1-3.8 3.5-6.5 3.5z"
            fill="#FFFFFF"
            transform="scale(0.84) translate(4.5, 4.5)"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="19" fill="#111111" />
          <path
            d="M17 31V17h2.4l11.2 14.5V17H33v14h-2.3L19.4 16.5V31H17z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "gmail":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <path fill="#4285F4" d="M6 15.5V36c0 1.7 1.3 3 3 3h6V23.2L6 15.5z" />
          <path fill="#34A853" d="M42 15.5V36c0 1.7-1.3 3-3 3h-6V23.2l9-7.7z" />
          <path fill="#FBBC05" d="M33 23.2l9-7.7c0-2.8-3.2-4.4-5.4-2.7L33 15.6v7.6z" />
          <path fill="#EA4335" d="M15 23.2l9 6.8 9-6.8v-7.6l-9 6.8-9-6.8v7.6z" />
          <path fill="#C5221F" d="M6 15.5l9 7.7v-7.6l-3.6-2.8C9.2 11.1 6 12.7 6 15.5z" />
        </svg>
      );
    case "figma":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <path fill="#F24E1E" d="M17.5 6H24v12h-6.5a6 6 0 110-12z" />
          <path fill="#FF7262" d="M24 6h6.5a6 6 0 110 12H24V6z" />
          <path fill="#A259FF" d="M17.5 18H24v12h-6.5a6 6 0 110-12z" />
          <circle fill="#1ABCFE" cx="30" cy="24" r="6" />
          <path fill="#0ACF83" d="M17.5 30H24v6a6 6 0 11-6.5-6z" />
        </svg>
      );
    case "gemini":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <defs>
            <linearGradient id="gemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1A73E8" />
              <stop offset="55%" stopColor="#8E54E9" />
              <stop offset="100%" stopColor="#E9428B" />
            </linearGradient>
          </defs>
          <path
            fill="url(#gemGrad)"
            d="M24 4c1.6 10.7 9.3 18.4 20 20-10.7 1.6-18.4 9.3-20 20-1.6-10.7-9.3-18.4-20-20 10.7-1.6 18.4-9.3 20-20z"
          />
        </svg>
      );
    case "slack":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <path fill="#36C5F0" d="M13 26a3.5 3.5 0 11-3.5-3.5H13V26zm1.8 0a3.5 3.5 0 017 0v8.8a3.5 3.5 0 01-7 0V26z" />
          <path fill="#2EB67D" d="M22 13a3.5 3.5 0 113.5-3.5V13H22zm0 1.8a3.5 3.5 0 010 7H13.2a3.5 3.5 0 010-7H22z" />
          <path fill="#ECB22E" d="M35 22a3.5 3.5 0 113.5 3.5H35V22zm-1.8 0a3.5 3.5 0 01-7 0v-8.8a3.5 3.5 0 017 0V22z" />
          <path fill="#E01E5A" d="M26 35a3.5 3.5 0 11-3.5 3.5V35H26zm0-1.8a3.5 3.5 0 010-7h8.8a3.5 3.5 0 010 7H26z" />
        </svg>
      );
    case "threejs":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="19" fill="#5B21B6" />
          <polygon
            points="24,10 37,33 11,33"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon
            points="24,18 30,30 18,30"
            fill="#C4B5FD"
          />
        </svg>
      );
    case "meta":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <defs>
            <linearGradient id="metaGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#0064E0" />
              <stop offset="100%" stopColor="#0082FB" />
            </linearGradient>
          </defs>
          <path
            fill="none"
            stroke="url(#metaGrad)"
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.5 33c-3.8 0-6.5-3.2-6.5-7.6 0-5.4 3.5-11.4 8-11.4 3.3 0 5.5 2.7 7 6.2 1.5-3.5 3.7-6.2 7-6.2 4.5 0 8 6 8 11.4 0 4.4-2.7 7.6-6.5 7.6-3.3 0-5.4-2.4-8.5-7.7C20.9 30.6 18.8 33 15.5 33z"
          />
        </svg>
      );
    case "react":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="3.6" fill="#087EA4" />
          <g fill="none" stroke="#087EA4" strokeWidth="2.2">
            <ellipse cx="24" cy="24" rx="18" ry="7" />
            <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" />
            <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" />
          </g>
        </svg>
      );
    case "analytics":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <rect x="30" y="9" width="8" height="30" rx="4" fill="#F9AB00" />
          <rect x="19" y="19" width="8" height="20" rx="4" fill="#E37400" />
          <circle cx="12" cy="34" r="4.5" fill="#E37400" />
        </svg>
      );
    case "typescript":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <rect x="6" y="6" width="36" height="36" rx="8" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M15 24.5h9.5v2.8h-3.2V36h-3.1v-8.7H15v-2.8zm14.6-.3c2.4 0 4.2 1.1 4.9 2.9l-2.5 1.3c-.4-.9-1.2-1.4-2.3-1.4-1.1 0-1.8.5-1.8 1.2 0 .8.8 1.1 2.4 1.7 2.4.8 4.4 1.7 4.4 4.2 0 2.6-2.1 4.2-5.1 4.2-2.7 0-4.8-1.2-5.6-3.3l2.6-1.3c.5 1.1 1.5 1.8 3 1.8 1.2 0 2-.5 2-1.3 0-.8-.7-1.2-2.5-1.8-2.4-.8-4.2-1.7-4.2-4.1 0-2.4 2-3.9 4.7-3.9z"
          />
        </svg>
      );
    case "calendar":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <rect x="7" y="7" width="34" height="34" rx="6" fill="#4285F4" />
          <rect x="13" y="13" width="22" height="22" rx="2" fill="#FFFFFF" />
          <path fill="#EA4335" d="M35 35l6-6v6c0 3.3-2.7 6-6 6h-6l6-6z" />
          <path fill="#FBBC05" d="M7 35h6v6h-2c-2.2 0-4-1.8-4-4v-2z" />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#1A73E8"
            fontSize="14"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            31
          </text>
        </svg>
      );
    case "mongodb":
      return (
        <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 48 48">
          <path
            fill="#00A35C"
            d="M24 6c-4.5 5.8-10 12.2-10 20.4 0 6.5 4.3 11.4 9 13.3l1 3.3h2l.9-3.3c4.7-1.9 9-6.8 9-13.3C35.9 18.2 28.5 11.8 24 6z"
          />
          <path fill="#00ED64" d="M24 6c4.5 5.8 10 12.2 10 20.4 0 6.5-4.3 11.4-9 13.3V6z" opacity="0.55" />
        </svg>
      );
  }
}

const STORY_SLIDES = [
  {
    chapter: "01 // THE CHALLENGE",
    title: "Closing the Vendor Divide",
    caption:
      "Businesses used to juggle separate teams for web, ads, and video—losing brand consistency at every handoff. We built one unified studio to solve it.",
    image: "/images/anrika-story-banner.jpg",
  },
  {
    chapter: "02 // IN-HOUSE CINEMA",
    title: "Crafted Frame by Frame",
    caption:
      "Our in-house photography and 4K/8K video crew shoots every campaign with cohesive lighting, art direction, and tactile brand storytelling.",
    image: "/studio/camera-close.jpg",
  },
  {
    chapter: "03 // SYNCHRONIZED STRATEGY",
    title: "Where Code Meets Growth",
    caption:
      "Engineers, media buyers, and creative directors collaborate from day one so your flagship website and Meta ad funnels amplify each other.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop",
  },
  {
    chapter: "04 // EST. 2026",
    title: "Three Distinct Offices, One Vision",
    caption:
      "Operating across 3 distinct offices with 80% client-reviewed satisfaction, delivering unforgettable digital experiences worldwide.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop",
  },
];

// Stepped gallery positions cascading diagonally down to bottom-right (matching 01 // COMPANY BACKGROUND reference frames)
const STEPPED_LAYOUT = [
  { xDesktop: -35, yDesktop: 16, xTablet: -15, yTablet: 34, xMobile: -94, yMobile: 110, rot: -1.5, z: 2 },
  { xDesktop: 110, yDesktop: 48, xTablet: 70, yTablet: 62, xMobile: -47, yMobile: 124, rot: 1, z: 3 },
  { xDesktop: 255, yDesktop: 80, xTablet: 155, yTablet: 90, xMobile: 0, yMobile: 138, rot: -1.5, z: 4 },
  { xDesktop: 400, yDesktop: 112, xTablet: 240, yTablet: 118, xMobile: 47, yMobile: 152, rot: 1.5, z: 5 },
  { xDesktop: 545, yDesktop: 144, xTablet: 320, yTablet: 146, xMobile: 94, yMobile: 166, rot: -1, z: 6 },
  { xDesktop: 110, yDesktop: 48, xTablet: 70, yTablet: 62, xMobile: -47, yMobile: 124, rot: 0, z: 1 },
  { xDesktop: 400, yDesktop: 112, xTablet: 240, yTablet: 118, xMobile: 47, yMobile: 152, rot: 0, z: 1 },
];

const STUDIO_ARC_TOP = [
  { id: "arc-t0", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=500&auto=format&fit=crop", label: "Luxury Shoot", arcY: 16 },
  { id: "arc-t1", image: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=500&auto=format&fit=crop", label: "Editorial", arcY: 4 },
  { id: "arc-t2", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=500&auto=format&fit=crop", label: "Campaigns", arcY: 22 },
  { id: "arc-t3", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop", label: "Product Film", arcY: 8 },
  { id: "arc-t4", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=500&auto=format&fit=crop", label: "Art Direction", arcY: -16 },
  { id: "arc-t5", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=500&auto=format&fit=crop", label: "Commercial", arcY: -24 },
  { id: "arc-t6", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=500&auto=format&fit=crop", label: "Stills", arcY: -8 },
  { id: "arc-t7", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500&auto=format&fit=crop", label: "Architecture", arcY: 10 },
  { id: "arc-t8", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=500&auto=format&fit=crop", label: "Brand Craft", arcY: -6 },
  { id: "arc-t9", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=500&auto=format&fit=crop", label: "Audio Lab", arcY: -16 },
  { id: "arc-t10", image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=500&auto=format&fit=crop", label: "Hospitality", arcY: 8 },
  { id: "arc-t11", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=500&auto=format&fit=crop", label: "Lookbook", arcY: 22 },
  { id: "arc-t12", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=500&auto=format&fit=crop", label: "Macro Craft", arcY: 6 },
];

const STUDIO_ARC_BOTTOM = [
  { id: "arc-b0", image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=500&auto=format&fit=crop", label: "Ceramic Craft", arcY: -8 },
  { id: "arc-b1", image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=500&auto=format&fit=crop", label: "Motion Rig", arcY: 10 },
  { id: "arc-b2", image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=500&auto=format&fit=crop", label: "Hardware UI", arcY: -14 },
  { id: "arc-b3", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500&auto=format&fit=crop", label: "Ad Creative", arcY: 6 },
  { id: "arc-b4", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=500&auto=format&fit=crop", label: "Talent", arcY: 20 },
  { id: "arc-b5", image: "/studio/studio-bg-bokeh.jpg", label: "Color Grade", arcY: 26 },
  { id: "arc-b6", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=500&auto=format&fit=crop", label: "Code Systems", arcY: 12 },
  { id: "arc-b7", image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=500&auto=format&fit=crop", label: "Edit Suite", arcY: -8 },
  { id: "arc-b8", image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=500&auto=format&fit=crop", label: "Wireframes", arcY: -2 },
  { id: "arc-b9", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=500&auto=format&fit=crop", label: "Spaces", arcY: -14 },
  { id: "arc-b10", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=500&auto=format&fit=crop", label: "Studios", arcY: -24 },
  { id: "arc-b11", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=500&auto=format&fit=crop", label: "Team Craft", arcY: -10 },
  { id: "arc-b12", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=500&auto=format&fit=crop", label: "Interface", arcY: 8 },
];

const OBJECTIVE_CARDS_META = [
  {
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=700&auto=format&fit=crop",
    tag: "Web Flagships",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=700&auto=format&fit=crop",
    tag: "Meta Performance",
  },
  {
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=700&auto=format&fit=crop",
    tag: "4K / 8K Cinema",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=700&auto=format&fit=crop",
    tag: "Organic Authority",
  },
];

const SPOTLIGHT_MOSAIC = [
  { id: "sp-1", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=500&auto=format&fit=crop", title: "Luxury Campaigns" },
  { id: "sp-2", image: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=500&auto=format&fit=crop", title: "Editorial Stills" },
  { id: "sp-3", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop", title: "Product Craft" },
  { id: "sp-4", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=500&auto=format&fit=crop", title: "Beauty Systems" },
  { id: "sp-5", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=500&auto=format&fit=crop", title: "Cinema Motion" },
  { id: "sp-6", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=500&auto=format&fit=crop", title: "Fashion Direction" },
  { id: "sp-7", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=500&auto=format&fit=crop", title: "Brand Rituals" },
  { id: "sp-8", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500&auto=format&fit=crop", title: "Conversion Data" },
  { id: "sp-9", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=500&auto=format&fit=crop", title: "Sound & Texture" },
  { id: "sp-10", image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=500&auto=format&fit=crop", title: "Hospitality Films" },
  { id: "sp-11", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=500&auto=format&fit=crop", title: "Runway Edits" },
  { id: "sp-12", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=500&auto=format&fit=crop", title: "Botanical Macro" },
  { id: "sp-13", image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=500&auto=format&fit=crop", title: "Atelier Ceramics" },
  { id: "sp-14", image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=500&auto=format&fit=crop", title: "Dynamic Shoots" },
  { id: "sp-15", image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=500&auto=format&fit=crop", title: "Interactive Systems" },
];

const PARTNERSHIP_TIERS = [
  {
    id: "sprint",
    eyebrow: "Launch Sprint",
    metric: "01",
    unit: "Sprint",
    title: "Flagship Web",
    subtitle: "Bespoke Next.js launch",
    featured: false,
    rotate: -4,
  },
  {
    id: "growth",
    eyebrow: "Growth Studio",
    metric: "02",
    unit: "360°",
    title: "Full Ecosystem",
    subtitle: "Web + Meta Ads + Cinema",
    featured: true,
    badge: "Popular",
    rotate: 1,
  },
  {
    id: "atelier",
    eyebrow: "Enterprise",
    metric: "03",
    unit: "Offices",
    title: "Atelier Partner",
    subtitle: "Dedicated multi-city leads",
    featured: false,
    rotate: 4,
  },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

/**
 * Pure GPU scroll-linked word reveal span (zero React re-renders & zero CSS blur repaints).
 */
const ScrollWordSpan = React.memo(function ScrollWordSpan({
  word,
  progress,
  inStart,
  inEnd,
  className = "",
}: {
  word: string;
  progress: MotionValue<number>;
  inStart: number;
  inEnd: number;
  className?: string;
}) {
  const opacity = useTransform(progress, [inStart, inEnd], [0.14, 1], { ease: easeInOut });
  const y = useTransform(progress, [inStart, inEnd], [8, 0], { ease: easeInOut });
  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block will-change-[transform,opacity] ${className}`}
    >
      {word}
    </motion.span>
  );
});

type HeroCardItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  xDesktop: number;
  xTablet: number;
  xMobile: number;
  yArc: number;
  rotate: number;
  z: number;
};

type SteppedOffset = {
  xDesktop: number;
  yDesktop: number;
  xTablet: number;
  yTablet: number;
  xMobile: number;
  yMobile: number;
  rot: number;
  z: number;
};

/**
 * GPU-composited hero card: mount entrance + hover live on inner element,
 * while scroll choreography is driven purely by MotionValue transforms on outer wrapper.
 */
const ScrollHeroCard = React.memo(function ScrollHeroCard({
  card,
  idx,
  step,
  stage,
  viewport,
  isHovered,
  smoothProgress,
  onHoverStart,
  onHoverEnd,
}: {
  card: HeroCardItem;
  idx: number;
  step: SteppedOffset;
  stage: 0 | 1 | 2 | 3 | 4;
  viewport: "mobile" | "tablet" | "desktop";
  isHovered: boolean;
  smoothProgress: MotionValue<number>;
  onHoverStart: (id: string) => void;
  onHoverEnd: () => void;
}) {
  const isCenter = idx === 3;

  const restX =
    viewport === "mobile"
      ? card.xMobile
      : viewport === "tablet"
      ? card.xTablet
      : card.xDesktop;
  const restY = card.yArc;
  const restRot = card.rotate;

  const heroX =
    stage >= 2 ? restX : stage === 1 ? (idx - 3) * 4 : 0;
  const heroY =
    stage >= 2
      ? restY
      : stage === 1
      ? Math.abs(idx - 3) * 2
      : isCenter
      ? 0
      : 90;
  const heroRot =
    stage >= 2
      ? restRot
      : stage === 1
      ? (idx - 3) * 2.5
      : isCenter
      ? -9
      : 0;

  const stepX =
    viewport === "mobile"
      ? step.xMobile
      : viewport === "tablet"
      ? step.xTablet
      : step.xDesktop;
  const stepY =
    viewport === "mobile"
      ? step.yMobile
      : viewport === "tablet"
      ? step.yTablet
      : step.yDesktop;

  const stackBaseX = (idx - 3) * (viewport === "mobile" ? 3 : 5);
  const stackBaseY =
    viewport === "mobile" ? 44 : viewport === "tablet" ? 56 : 64;

  const midBaseX = viewport === "mobile" ? -12 : viewport === "tablet" ? 10 : 18;
  const midStepX = viewport === "mobile" ? 24 : viewport === "tablet" ? 46 : 66;
  const midBaseY = viewport === "mobile" ? 86 : viewport === "tablet" ? 42 : 42;
  const midStepY = viewport === "mobile" ? 12 : viewport === "tablet" ? 20 : 26;
  const openMidX = midBaseX + idx * midStepX;
  const openMidY = midBaseY + idx * midStepY;
  const openMidRot = (idx - 2) * 1.1;

  const heroStops = [0, 0.06, 0.28, 0.36, 0.56, 0.78, 1];
  const scrollDeltaX = useTransform(
    smoothProgress,
    heroStops,
    [
      0,
      0,
      stackBaseX - restX,
      stackBaseX - restX,
      openMidX - restX,
      stepX - restX,
      stepX - restX,
    ],
    { ease: easeInOut }
  );
  const scrollDeltaY = useTransform(
    smoothProgress,
    heroStops,
    [
      0,
      0,
      stackBaseY - restY,
      stackBaseY - restY,
      openMidY - restY,
      stepY - restY,
      stepY - restY,
    ],
    { ease: easeInOut }
  );
  const scrollDeltaRot = useTransform(
    smoothProgress,
    heroStops,
    [
      0,
      0,
      (idx - 3) * 0.5 - restRot,
      (idx - 3) * 0.5 - restRot,
      openMidRot - restRot,
      step.rot - restRot,
      step.rot - restRot,
    ],
    { ease: easeInOut }
  );
  const scrollOpacity = useTransform(
    smoothProgress,
    [0, 0.38, 0.52, 1],
    idx >= 5 ? [1, 1, 0, 0] : [1, 1, 1, 1],
    { ease: easeInOut }
  );
  const scrollScale = useTransform(
    smoothProgress,
    [0, 0.54, 0.74, 1],
    viewport === "mobile" ? [1, 1, 0.94, 0.94] : [1, 1, 1, 1],
    { ease: easeInOut }
  );
  const scrollZ = useTransform(smoothProgress, [0, 0.14, 0.15, 1], [
    card.z,
    card.z,
    step.z,
    step.z,
  ]);

  return (
    <motion.div
      style={{
        x: scrollDeltaX,
        y: scrollDeltaY,
        rotate: scrollDeltaRot,
        scale: scrollScale,
        opacity: scrollOpacity,
        zIndex: isHovered ? 40 : scrollZ,
      }}
      className="absolute will-change-[transform,opacity]"
    >
      <motion.div
        initial={{
          opacity: isCenter ? 0.95 : 0,
          y: isCenter ? 300 : 100,
          x: 0,
          rotate: isCenter ? -16 : 0,
          scale: isCenter ? 0.92 : 0.88,
        }}
        animate={{
          opacity: stage === 0 && !isCenter ? 0 : 1,
          x: heroX,
          y: isHovered ? heroY - 12 : heroY,
          rotate: isHovered ? 0 : heroRot,
          scale: isHovered ? 1.07 : stage >= 2 ? 1 : 0.96,
        }}
        transition={{
          type: "spring",
          stiffness: 110,
          damping: 20,
          mass: 0.75,
          delay: stage === 0 && isCenter ? 0.06 : 0,
        }}
        onMouseEnter={() => stage >= 2 && onHoverStart(card.id)}
        onMouseLeave={onHoverEnd}
        className="w-[126px] h-[126px] sm:w-44 sm:h-44 md:w-[216px] md:h-[216px] lg:w-[228px] lg:h-[228px] rounded-2xl overflow-hidden bg-white p-1.5 shadow-[0_14px_34px_-10px_rgba(52,42,41,0.32)] border border-[#722F37]/15 cursor-pointer group"
      >
        <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#E8DCC6]">
          <Image
            src={card.image}
            alt={card.title}
            fill
            priority={isCenter}
            sizes="(max-width: 640px) 126px, (max-width: 1024px) 176px, 228px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#342A29]/85 via-transparent to-transparent flex flex-col justify-end p-2 text-left opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span className="text-[9px] uppercase tracking-wider text-[#E8DCC6]/80 font-semibold leading-tight">
              {card.category}
            </span>
            <span className="text-[11px] font-bold text-white leading-tight truncate">
              {card.title}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

type BridgeCardItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  offsetX: number;
  offsetY: number;
  rotate: number;
  fanX: number;
  fanY: number;
  fanRot: number;
  scale: number;
  z: number;
  revealAt: number;
  diagDesktop: { x: number; y: number; rot: number };
  diagTablet: { x: number; y: number; rot: number };
  diagMobile: { x: number; y: number; rot: number };
  gridCol: number;
  gridRow: number;
};

type GridConfigType = {
  originX: number;
  originY: number;
  colStep: number;
  rowStep: number;
  cardW: number;
  cardH: number;
  folderW: number;
  folderH: number;
  folderCenterOffsetY: number;
  folderTopTrim: number;
  centerY: number;
  centerScale: number;
};

/**
 * Pure GPU MotionValue card for the Bridge -> Diagonal Cascade -> Vision/Mission Grid.
 */
const ScrollBridgeCard = React.memo(function ScrollBridgeCard({
  card,
  cardIdx,
  viewport,
  gridConfig,
  smoothProgress,
}: {
  card: BridgeCardItem;
  cardIdx: number;
  viewport: "mobile" | "tablet" | "desktop";
  gridConfig: GridConfigType;
  smoothProgress: MotionValue<number>;
}) {
  const diagCoord =
    viewport === "mobile"
      ? card.diagMobile
      : viewport === "tablet"
      ? card.diagTablet
      : card.diagDesktop;

  const gx = gridConfig.originX + (card.gridCol - 1) * gridConfig.colStep;
  const gy =
    gridConfig.originY +
    (card.gridRow === 0 ? -gridConfig.rowStep / 2 : gridConfig.rowStep / 2);

  const dScale = viewport === "mobile" ? 1.04 : 1.15;
  const cScaleBase = viewport === "mobile" ? 1.04 : 1.12;

  const sx0 = card.offsetX * gridConfig.centerScale;
  const sx1 = card.fanX * gridConfig.centerScale;
  const sy0 = gridConfig.centerY + card.offsetY * gridConfig.centerScale;
  const sy1 = gridConfig.centerY + card.fanY * gridConfig.centerScale;
  const sc0 = card.scale * cScaleBase;
  const sc1 = cScaleBase;

  const bridgeStops = [0, 0.16, 0.28, 0.5, 0.62, 0.82, 1];
  const x = useTransform(
    smoothProgress,
    bridgeStops,
    [sx0, sx0, sx1, diagCoord.x, diagCoord.x, gx, gx],
    { ease: easeInOut }
  );
  const y = useTransform(
    smoothProgress,
    bridgeStops,
    [
      cardIdx === 0 ? sy0 : sy0 + 20,
      sy0,
      sy1,
      diagCoord.y,
      diagCoord.y,
      gy,
      gy,
    ],
    { ease: easeInOut }
  );
  const rotate = useTransform(
    smoothProgress,
    bridgeStops,
    [card.rotate, card.rotate, card.fanRot, diagCoord.rot, diagCoord.rot, 0, 0],
    { ease: easeInOut }
  );
  const scale = useTransform(
    smoothProgress,
    bridgeStops,
    [cardIdx === 0 ? 0.78 * sc0 : 0.55 * sc0, sc0, sc1, dScale, dScale, 1, 1],
    { ease: easeInOut }
  );
  const enterStart = Math.max(0, card.revealAt);
  const enterEnd = Math.min(0.26, card.revealAt + 0.1);
  const opacity = useTransform(
    smoothProgress,
    [0, enterStart, enterEnd, 1],
    [cardIdx === 0 ? 0.55 : 0, cardIdx === 0 ? 0.55 : 0, 1, 1],
    { ease: easeInOut }
  );
  const pointerEvents = useTransform(
    smoothProgress,
    [0, 0.72, 0.73, 1],
    ["none", "none", "auto", "auto"]
  );

  return (
    <motion.div
      style={{
        left: "50%",
        top: "50%",
        width: gridConfig.cardW,
        height: gridConfig.cardH,
        marginLeft: -gridConfig.cardW / 2,
        marginTop: -gridConfig.cardH / 2,
        zIndex: 20 + card.z,
        x,
        y,
        rotate,
        scale,
        opacity,
        pointerEvents,
      }}
      className="absolute rounded-xl sm:rounded-2xl overflow-hidden bg-white p-1 shadow-[0_14px_34px_-12px_rgba(52,42,41,0.34)] border border-[#722F37]/15 cursor-pointer group transition-transform duration-200 hover:-translate-y-1.5 hover:scale-105 hover:z-50 will-change-[transform,opacity]"
    >
      <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-[#E8DCC6]">
        <Image
          src={card.image}
          alt={card.title}
          fill
          sizes="(max-width: 640px) 108px, 152px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#342A29]/90 via-transparent to-transparent flex flex-col justify-end p-2 text-left opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-[#E8DCC6]/80 font-semibold leading-tight">
            {card.category}
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold text-white leading-tight truncate">
            {card.title}
          </span>
        </div>
      </div>
    </motion.div>
  );
});

/**
 * Pure GPU scroll tile for the 5x3 Photo Gallery Mosaic.
 */
const ScrollMosaicTile = React.memo(function ScrollMosaicTile({
  tile,
  idx,
  viewport,
  smoothProgress,
}: {
  tile: { id: string; image: string; title: string };
  idx: number;
  viewport: "mobile" | "tablet" | "desktop";
  smoothProgress: MotionValue<number>;
}) {
  const row = Math.floor(idx / 5);
  const col = idx % 5;
  const archMap = [30, 8, -18, 8, 30];
  const colArchY = viewport === "mobile" ? 0 : archMap[col];
  const clusterPullX = viewport === "mobile" ? 0 : (2 - col) * 65;
  const clusterPullY = viewport === "mobile" ? 0 : (1 - row) * 42;

  const opacity = useTransform(
    smoothProgress,
    [0, 0.32, 0.5, 1],
    viewport === "mobile" ? [1, 1, 1, 1] : [0, 0, 0.92, 0.92],
    { ease: easeInOut }
  );
  const x = useTransform(
    smoothProgress,
    [0, 0.42, 0.8, 1],
    viewport === "mobile" ? [0, 0, 0, 0] : [clusterPullX, clusterPullX, 0, 0],
    { ease: easeInOut }
  );
  const y = useTransform(
    smoothProgress,
    [0, 0.42, 0.8, 1],
    viewport === "mobile"
      ? [0, 0, 0, 0]
      : [clusterPullY, clusterPullY, colArchY, colArchY],
    { ease: easeInOut }
  );
  const scale = useTransform(
    smoothProgress,
    [0, 0.42, 0.8, 1],
    viewport === "mobile" ? [1, 1, 1, 1] : [0.76, 0.76, 1, 1],
    { ease: easeInOut }
  );

  return (
    <motion.div
      style={{ opacity, x, y, scale }}
      className="group relative h-44 sm:h-52 md:h-56 rounded-2xl overflow-hidden bg-[#FAF6EE] border border-[#722F37]/10 shadow-sm hover:shadow-lg hover:z-20 transition-shadow duration-300 will-change-[transform,opacity]"
    >
      <Image
        src={tile.image}
        alt={tile.title}
        fill
        sizes="(max-width: 768px) 50vw, 280px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#342A29]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3">
        <span className="text-[10px] font-semibold text-white">
          {tile.title}
        </span>
      </div>
    </motion.div>
  );
});

export default function AboutPageContent() {
  const showcaseRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const storyBannerRef = useRef<HTMLDivElement>(null);
  const trustedRef = useRef<HTMLElement>(null);
  const bridgeRef = useRef<HTMLElement>(null);
  const cultureRef = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLElement>(null);
  const objectivesRef = useRef<HTMLElement>(null);
  const mosaicRef = useRef<HTMLDivElement>(null);
  const tiersRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: storyScrollY } = useScroll({
    target: storyRef,
    offset: ["start 92%", "center 42%"],
  });
  const { scrollYProgress: bannerParallaxY } = useScroll({
    target: storyBannerRef,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: trustedScrollY } = useScroll({
    target: trustedRef,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: bridgeScrollY } = useScroll({
    target: bridgeRef,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: mosaicScrollY } = useScroll({
    target: mosaicRef,
    offset: ["start 90%", "end end"],
  });

  // Crisp overdamped scroll filter: eliminates wheel-tick jerkiness without lagging behind scroll
  const fluidScroll = { stiffness: 260, damping: 32, mass: 0.2, restDelta: 0.001 };
  const smoothScrollYProgress = useSpring(scrollYProgress, fluidScroll);
  const smoothStoryScrollY = useSpring(storyScrollY, fluidScroll);
  const smoothBannerParallaxY = useSpring(bannerParallaxY, fluidScroll);
  const smoothTrustedScrollY = useSpring(trustedScrollY, fluidScroll);
  const smoothBridgeScrollY = useSpring(bridgeScrollY, fluidScroll);
  const smoothMosaicScrollY = useSpring(mosaicScrollY, fluidScroll);

  const isCultureInView = useInView(cultureRef, { once: true, amount: 0.16 });
  const isValuesInView = useInView(valuesRef, { once: true, amount: 0.14 });
  const isObjectivesInView = useInView(objectivesRef, { once: true, amount: 0.16 });
  const isTiersInView = useInView(tiersRef, { once: true, amount: 0.2 });
  // Gentle inverse parallax keeps background image balanced while the frame scrolls cleanly
  const fixedImageY = useTransform(smoothBannerParallaxY, [0, 1], [-80, 80], { ease: easeInOut });
  // Slowed, synchronized horizontal slide for Two-Row Stack Tiles
  const trustedScrollX = useTransform(smoothTrustedScrollY, [0, 1], [30, -135], { ease: easeInOut });
  const trustedScrollXRow2 = useTransform(smoothTrustedScrollY, [0, 1], [-135, 30], { ease: easeInOut });

  // Derived eased GPU MotionValues synchronized across every section
  const heroExitOpacity = useTransform(smoothScrollYProgress, [0, 0.05, 0.16, 1], [1, 1, 0, 0], { ease: easeInOut });
  const heroExitY = useTransform(smoothScrollYProgress, [0, 0.05, 0.24, 1], [0, 0, -160, -160], { ease: easeInOut });
  const heroExitPointer = useTransform(
    smoothScrollYProgress,
    [0, 0.1, 0.11, 1],
    ["auto", "auto", "none", "none"]
  );
  const heroTagOpacity = useTransform(smoothScrollYProgress, [0, 0.05, 0.14, 1], [1, 1, 0, 0], { ease: easeInOut });
  const heroTagY = useTransform(smoothScrollYProgress, [0, 0.05, 0.22, 1], [0, 0, -24, -24], { ease: easeInOut });
  const subExitOpacity = useTransform(smoothScrollYProgress, [0, 0.06, 0.15, 1], [1, 1, 0, 0], { ease: easeInOut });
  const subExitY = useTransform(smoothScrollYProgress, [0, 0.06, 0.24, 1], [0, 0, -80, -80], { ease: easeInOut });
  const subExitPointer = useTransform(
    smoothScrollYProgress,
    [0, 0.1, 0.11, 1],
    ["auto", "auto", "none", "none"]
  );
  const splitOpacity = useTransform(smoothScrollYProgress, [0, 0.26, 0.36, 1], [0, 0, 1, 1], { ease: easeInOut });
  const splitY = useTransform(smoothScrollYProgress, [0, 0.26, 0.42, 1], [20, 20, 0, 0], { ease: easeInOut });
  const splitPointer = useTransform(
    smoothScrollYProgress,
    [0, 0.28, 0.29, 1],
    ["none", "none", "auto", "auto"]
  );
  const splitDetailsOpacity = useTransform(smoothScrollYProgress, [0, 0.54, 0.74, 1], [0, 0, 1, 1], { ease: easeInOut });
  const splitDetailsY = useTransform(smoothScrollYProgress, [0, 0.54, 0.74, 1], [16, 16, 0, 0], { ease: easeInOut });
  const splitTagScale = useTransform(smoothScrollYProgress, [0, 0.56, 0.68, 1], [0.75, 0.75, 1, 1], { ease: easeInOut });
  const splitTagY = useTransform(smoothScrollYProgress, [0, 0.54, 0.74, 1], [14, 14, 0, 0], { ease: easeInOut });
  const splitIndicatorX = useTransform(smoothScrollYProgress, [0, 0.54, 0.74, 1], [20, 20, 0, 0], { ease: easeInOut });
  const splitIndicatorPointer = useTransform(
    smoothScrollYProgress,
    [0, 0.6, 0.61, 1],
    ["none", "none", "auto", "auto"]
  );

  // 02 // OUR STORY MotionValues
  const storyEyebrowOpacity = useTransform(smoothStoryScrollY, [0, 0.48, 1], [0.15, 1, 1], { ease: easeInOut });
  const storyEyebrowY = useTransform(smoothStoryScrollY, [0, 0.48, 1], [10, 0, 0], { ease: easeInOut });
  const storyTagOpacity = useTransform(smoothStoryScrollY, [0, 0.72, 0.98, 1], [0, 0, 1, 1], { ease: easeInOut });
  const storyTagScale = useTransform(smoothStoryScrollY, [0, 0.75, 0.95, 1], [0.72, 0.72, 1, 1], { ease: easeInOut });
  const storyTagY = useTransform(smoothStoryScrollY, [0, 0.72, 0.98, 1], [14, 14, 0, 0], { ease: easeInOut });
  const storyBannerOpacity = useTransform(smoothStoryScrollY, [0, 0.08, 0.85, 1], [0.25, 0.25, 1, 1], { ease: easeInOut });
  const storyBannerY = useTransform(smoothStoryScrollY, [0, 0.08, 0.85, 1], [48, 48, 0, 0], { ease: easeInOut });
  const storyBannerScale = useTransform(smoothStoryScrollY, [0, 0.08, 0.85, 1], [0.96, 0.96, 1, 1], { ease: easeInOut });
  const storyControlsOpacity = useTransform(smoothStoryScrollY, [0, 0.55, 0.92, 1], [0, 0, 1, 1], { ease: easeInOut });
  const storyControlsTopY = useTransform(smoothStoryScrollY, [0, 0.55, 0.92, 1], [-10, -10, 0, 0], { ease: easeInOut });
  const storyControlsBottomY = useTransform(smoothStoryScrollY, [0, 0.55, 0.92, 1], [14, 14, 0, 0], { ease: easeInOut });

  // 03 // STACK MotionValues
  const trustedSubOpacity = useTransform(smoothTrustedScrollY, [0, 0.14, 0.42, 1], [0, 0, 1, 1], { ease: easeInOut });
  const trustedSubY = useTransform(smoothTrustedScrollY, [0, 0.14, 0.42, 1], [10, 10, 0, 0], { ease: easeInOut });

  // 04 // BRIDGE -> VISION & MISSION MotionValues
  const bridgeExitOpacity = useTransform(smoothBridgeScrollY, [0, 0.28, 0.4, 1], [1, 1, 0, 0], { ease: easeInOut });
  const bridgeExitY = useTransform(smoothBridgeScrollY, [0, 0.28, 0.42, 1], [0, 0, -85, -85], { ease: easeInOut });
  const bridgeExitPointer = useTransform(
    smoothBridgeScrollY,
    [0, 0.33, 0.34, 1],
    ["auto", "auto", "none", "none"]
  );
  const bridgeTagsOpacity = useTransform(smoothBridgeScrollY, [0, 0.09, 0.18, 0.28, 0.4, 1], [0, 0, 1, 1, 0, 0], { ease: easeInOut });
  const bridgeTagsScale = useTransform(smoothBridgeScrollY, [0, 0.09, 0.18, 1], [0.72, 0.72, 1, 1], { ease: easeInOut });
  const bridgeTagsY = useTransform(smoothBridgeScrollY, [0, 0.09, 0.18, 1], [14, 14, 0, 0], { ease: easeInOut });
  const bridgeCtaOpacity = useTransform(smoothBridgeScrollY, [0, 0.13, 0.22, 0.28, 0.4, 1], [0, 0, 1, 1, 0, 0], { ease: easeInOut });
  const bridgeCtaY = useTransform(smoothBridgeScrollY, [0, 0.13, 0.22, 1], [14, 14, 0, 0], { ease: easeInOut });
  const bridgeCtaPointer = useTransform(
    smoothBridgeScrollY,
    [0, 0.15, 0.16, 0.32, 0.33, 1],
    ["none", "none", "auto", "auto", "none", "none"]
  );
  const diagInfoOpacity = useTransform(smoothBridgeScrollY, [0, 0.4, 0.5, 0.6, 0.68, 1], [0, 0, 1, 1, 0, 0], { ease: easeInOut });
  const diagInfoScale = useTransform(smoothBridgeScrollY, [0, 0.4, 0.5, 0.6, 0.68, 1], [0.86, 0.86, 1, 1, 0.86, 0.86], { ease: easeInOut });
  const diagInfoY = useTransform(smoothBridgeScrollY, [0, 0.4, 0.5, 0.6, 0.68, 1], [18, 18, 0, 0, 18, 18], { ease: easeInOut });
  const visionEyeOpacity = useTransform(smoothBridgeScrollY, [0, 0.66, 0.78, 1], [0, 0, 1, 1], { ease: easeInOut });
  const visionEyeScale = useTransform(smoothBridgeScrollY, [0, 0.66, 0.78, 1], [0.72, 0.72, 1, 1], { ease: easeInOut });
  const visionIconsOpacity = useTransform(smoothBridgeScrollY, [0, 0.72, 0.84, 1], [0, 0, 1, 1], { ease: easeInOut });
  const visionIconsScale = useTransform(smoothBridgeScrollY, [0, 0.72, 0.84, 1], [0.55, 0.55, 1, 1], { ease: easeInOut });
  const visionIconsY = useTransform(smoothBridgeScrollY, [0, 0.72, 0.84, 1], [22, 22, 0, 0], { ease: easeInOut });
  const visionChromeOpacity = useTransform(smoothBridgeScrollY, [0, 0.74, 0.86, 1], [0, 0, 1, 1], { ease: easeInOut });
  const visionChromeY = useTransform(smoothBridgeScrollY, [0, 0.74, 0.86, 1], [26, 26, 0, 0], { ease: easeInOut });
  const visionChromeScale = useTransform(smoothBridgeScrollY, [0, 0.74, 0.86, 1], [0.96, 0.96, 1, 1], { ease: easeInOut });
  const visionChromePointer = useTransform(
    smoothBridgeScrollY,
    [0, 0.78, 0.79, 1],
    ["none", "none", "auto", "auto"]
  );
  const visionTextOpacity = useTransform(smoothBridgeScrollY, [0, 0.76, 0.88, 1], [0, 0, 1, 1], { ease: easeInOut });
  const visionTextY = useTransform(smoothBridgeScrollY, [0, 0.76, 0.88, 1], [14, 14, 0, 0], { ease: easeInOut });
  const visionTextX = useTransform(smoothBridgeScrollY, [0, 0.76, 0.88, 1], [-12, -12, 0, 0], { ease: easeInOut });
  const visionTextPointer = useTransform(
    smoothBridgeScrollY,
    [0, 0.8, 0.81, 1],
    ["none", "none", "auto", "auto"]
  );

  // 10 // MOSAIC MotionValues
  const dockFadeOpacity = useTransform(smoothMosaicScrollY, [0, 0.24, 0.44, 1], [1, 1, 0, 0], { ease: easeInOut });
  const dockFadeY = useTransform(smoothMosaicScrollY, [0, 0.24, 0.44, 1], [0, 0, -36, -36], { ease: easeInOut });
  const dockFadeScale = useTransform(smoothMosaicScrollY, [0, 0.24, 0.44, 1], [1, 1, 0.84, 0.84], { ease: easeInOut });
  const centerWidthMV = useTransform(smoothMosaicScrollY, [0, 0.18, 0.72, 1], ["305%", "305%", "128%", "128%"], { ease: easeInOut });
  const centerHeightMV = useTransform(smoothMosaicScrollY, [0, 0.18, 0.72, 1], ["125%", "125%", "162%", "162%"], { ease: easeInOut });
  const centerArchY = useTransform(smoothMosaicScrollY, [0, 0.08, 0.56, 0.72, 1], [165, 165, -10, -18, -18], { ease: easeInOut });
  const anrikaBubbleOpacity = useTransform(smoothMosaicScrollY, [0, 0.78, 0.9, 1], [0, 0, 1, 1], { ease: easeInOut });
  const anrikaBubbleScale = useTransform(smoothMosaicScrollY, [0, 0.78, 0.9, 1], [0.65, 0.65, 1, 1], { ease: easeInOut });
  const anrikaBubbleRot = useTransform(smoothMosaicScrollY, [0, 0.78, 0.9, 1], [-10, -10, -3, -3], { ease: easeInOut });
  const spotlightMetaOpacity = useTransform(smoothMosaicScrollY, [0, 0.7, 0.84, 1], [0, 0, 1, 1], { ease: easeInOut });
  const spotlightMetaScale = useTransform(smoothMosaicScrollY, [0, 0.7, 0.84, 1], [0.7, 0.7, 1, 1], { ease: easeInOut });
  const spotlightMetaY = useTransform(smoothMosaicScrollY, [0, 0.7, 0.84, 1], [10, 10, 0, 0], { ease: easeInOut });

  // Fast 1x initial entrance stage on mount
  const [stage, setStage] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [trustedManualOffset, setTrustedManualOffset] = useState(0);
  const [storyIndex, setStoryIndex] = useState(0);
  const [showStoryOverlay, setShowStoryOverlay] = useState(true);
  const viewport = useViewport();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [activeDirection, setActiveDirection] = useState<"vision" | "mission">("vision");
  const [bentoDeckStep, setBentoDeckStep] = useState(0);
  const [objectiveIndex, setObjectiveIndex] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 250);
    const t2 = setTimeout(() => setStage(2), 550);
    const t3 = setTimeout(() => setStage(3), 800);
    const t4 = setTimeout(() => setStage(4), 1000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  // Auto-playing Dual-Arc Creative Culture Reveal (triggers automatically on view)
  const cultureHeadlineLines = [
    ["You", "will", "find", "your"],
    ["brand's", "rhythm", "among", "us"],
  ];
  const valuesEyebrowWords = ["05", "//", "CORE", "VALUES"];
  const valuesHeadlineLines = [
    ["Every", "project", "tells", "a"],
    ["brand", "story"],
  ];
  const bentoMiniDeck = [
    {
      title: "Design System",
      image:
        "https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=400&auto=format&fit=crop",
    },
    {
      title: "Commercial Campaigns",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=400&auto=format&fit=crop",
    },
    {
      title: "Full-Stack Craft",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400&auto=format&fit=crop",
    },
  ];
  const cultureSubtitleWords = [
    "Dive",
    "into",
    "an",
    "integrated",
    "digital",
    "studio",
    "where",
    "web",
    "architecture",
    "and",
    "commercial",
    "storytelling",
    "seamlessly",
    "merge.",
  ];

  const gridConfig =
    viewport === "mobile"
      ? {
          originX: 0,
          originY: 128,
          colStep: 108,
          rowStep: 118,
          cardW: 100,
          cardH: 110,
          folderW: 336,
          folderH: 286,
          folderCenterOffsetY: -22,
          folderTopTrim: 26,
          centerY: -96,
          centerScale: 0.96,
        }
      : viewport === "tablet"
      ? {
          originX: 175,
          originY: 32,
          colStep: 118,
          rowStep: 132,
          cardW: 110,
          cardH: 122,
          folderW: 374,
          folderH: 336,
          folderCenterOffsetY: -28,
          folderTopTrim: 28,
          centerY: -64,
          centerScale: 1.0,
        }
      : {
          originX: 255,
          originY: 36,
          colStep: 164,
          rowStep: 180,
          cardW: 152,
          cardH: 168,
          folderW: 512,
          folderH: 446,
          folderCenterOffsetY: -34,
          folderTopTrim: 28,
          centerY: -78,
          centerScale: 1.15,
        };

  const directionData = VISION_MISSION_CONTENT[activeDirection];
  const secondaryDirection = activeDirection === "vision" ? "mission" : "vision";
  const secondaryData = VISION_MISSION_CONTENT[secondaryDirection];

  const activeSlide = STORY_SLIDES[storyIndex];
  const handleTrustedPrev = () =>
    setTrustedManualOffset((prev) => Math.min(180, prev + 180));
  const handleTrustedNext = () =>
    setTrustedManualOffset((prev) => Math.max(-360, prev - 180));

  const handlePrevSlide = () =>
    setStoryIndex((prev) => (prev - 1 + STORY_SLIDES.length) % STORY_SLIDES.length);
  const handleNextSlide = () =>
    setStoryIndex((prev) => (prev + 1) % STORY_SLIDES.length);

  const handlePrevObjective = () =>
    setObjectiveIndex((prev) => Math.max(0, prev - 1));
  const handleNextObjective = () =>
    setObjectiveIndex((prev) =>
      Math.min(STRATEGIC_OBJECTIVES.length - 1, prev + 1)
    );

  const renderBlurRevealLines = (
    lines: string[][],
    isVisible: boolean,
    baseDelay = 0.25,
    wordStep = 0.16,
    blurPx = 8,
    finalOpacity = 1
  ) => {
    let runningIdx = 0;
    return lines.map((lineWords, lineIdx) => (
      <span key={`blur-line-${lineIdx}`} className="block">
        {lineWords.map((word, idx) => {
          const wordOrder = runningIdx++;
          return (
            <motion.span
              key={`bw-${lineIdx}-${idx}-${word}`}
              initial={{
                opacity: 0,
                y: 10,
                scale: 0.96,
              }}
              animate={
                isVisible
                  ? {
                      opacity: finalOpacity,
                      y: 0,
                      scale: 1,
                    }
                  : {
                      opacity: 0,
                      y: 10,
                      scale: 0.96,
                    }
              }
              transition={{
                duration: isVisible ? 0.48 : 0.2,
                delay: isVisible ? baseDelay + wordOrder * wordStep : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block mr-[0.26em] last:mr-0 will-change-[transform,opacity]"
            >
              {word}
            </motion.span>
          );
        })}
      </span>
    ));
  };

  const renderCultureArcRow = (
    tiles: typeof STUDIO_ARC_TOP,
    direction: "left" | "right"
  ) => (
    <div className="relative overflow-hidden py-6 sm:py-8">
      <div
        className={`flex items-center w-max ${
          direction === "left" ? "anrika-marquee-left" : "anrika-marquee-right"
        }`}
      >
        {[...tiles, ...tiles].map((tile, idx) => {
          const waveOffset =
            viewport === "mobile" ? Math.round(tile.arcY * 0.55) : tile.arcY;
          return (
            <div
              key={`${tile.id}-${idx}`}
              style={{ transform: `translateY(${waveOffset}px)` }}
              className="mr-4 sm:mr-6 md:mr-7 shrink-0"
            >
              <div className="group relative w-24 h-24 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden bg-[#FAF6EE] border border-[#722F37]/10 shadow-[0_10px_28px_-8px_rgba(52,42,41,0.18)] transition-transform duration-300 hover:scale-105">
                <Image
                  src={tile.image}
                  alt={tile.label}
                  fill
                  sizes="(max-width: 640px) 96px, 112px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#342A29]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-1.5">
                  <span className="text-[9px] font-semibold text-white truncate">
                    {tile.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#E8DCC6] text-[#342A29] font-editorial-sans">
      {/* ---------------------------------------------------------- */}
      {/* 1 & 2. SCROLL-CHOREOGRAPHED HERO -> COMPANY BACKGROUND     */}
      {/* ---------------------------------------------------------- */}
      <section
        ref={showcaseRef}
        id="background"
        className="relative w-full h-[235vh] md:h-[285vh] bg-gradient-to-b from-white via-[#FAF6EE] to-[#F5EBDD] border-b border-[#722F37]/15"
      >
        <div className="sticky top-20 h-[calc(100vh-5rem)] w-full overflow-hidden flex items-center justify-center px-4 sm:px-8 lg:px-12">
          {/* Subtle ambient warm spotlight glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(114, 47, 55, 0.06) 0%, rgba(232, 220, 198, 0.25) 45%, transparent 75%)",
            }}
          />

          <div className="relative z-10 max-w-7xl w-full h-full mx-auto flex flex-col items-center justify-center">
            {/* ==================== */}
            {/* HERO TEXT LAYER      */}
            {/* ==================== */}
            <motion.div
              style={{
                opacity: heroExitOpacity,
                y: heroExitY,
                pointerEvents: heroExitPointer,
              }}
              className="absolute inset-x-0 top-3 sm:top-7 flex flex-col items-center text-center z-20 px-4 will-change-[transform,opacity]"
            >
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5EBDD] border border-[#722F37]/20 text-[#722F37] mb-2 sm:mb-3 shadow-sm"
              >
                <EditorialStar size={11} color="#722F37" />
                <span className="text-[9px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.22em] uppercase font-bold">
                  ABOUT ANRIKA // EST. 2026
                </span>
              </motion.div>

              {/* Word-by-word animated headline */}
              <h1 className="font-editorial-serif text-[27px] sm:text-5xl md:text-[52px] font-semibold tracking-tight leading-[1.12] text-[#342A29] max-w-2xl">
                <span className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3">
                  {HERO_LINE_1.map((word, idx) => (
                    <motion.span
                      key={`${word}-${idx}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.48,
                        delay: 0.1 + idx * 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block will-change-[transform,opacity]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
                <span className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3 mt-1">
                  {HERO_LINE_2.map((word, idx) => (
                    <motion.span
                      key={`${word}-${idx}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.1 + (HERO_LINE_1.length + idx) * 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`inline-block will-change-[transform,opacity] ${
                        idx === 1 ? "text-[#722F37] italic" : ""
                      }`}
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </h1>
            </motion.div>

            {/* ======================================== */}
            {/* COMPANY BACKGROUND LEFT COLUMN (PHASE 2) */}
            {/* ======================================== */}
            <motion.div
              style={{
                opacity: splitOpacity,
                y: splitY,
                pointerEvents: splitPointer,
              }}
              className="absolute left-3 right-3 sm:left-4 sm:right-4 md:right-auto md:left-6 lg:left-10 top-3 sm:top-6 md:top-8 lg:top-10 md:max-w-[350px] lg:max-w-[440px] z-20 text-left space-y-2.5 sm:space-y-4 will-change-[transform,opacity]"
            >
              <span className="text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-bold text-[#722F37] block">
                01 // COMPANY BACKGROUND
              </span>

              <h2 className="font-editorial-serif text-[24px] sm:text-4xl lg:text-[48px] font-semibold tracking-tight leading-[1.08] text-[#342A29]">
                <span className="flex flex-wrap gap-x-2 sm:gap-x-2.5">
                  {SPLIT_WORDS_1.map((word, idx) => (
                    <ScrollWordSpan
                      key={word}
                      word={word}
                      progress={smoothScrollYProgress}
                      inStart={0.23 + 0.14 * (idx * 0.08)}
                      inEnd={0.23 + 0.14 * (idx * 0.08 + 0.34)}
                    />
                  ))}
                </span>
                <span className="flex flex-wrap gap-x-2 sm:gap-x-2.5 text-[#722F37]">
                  {SPLIT_WORDS_2.map((word, idx) => (
                    <ScrollWordSpan
                      key={word}
                      word={word}
                      progress={smoothScrollYProgress}
                      inStart={0.23 + 0.14 * ((idx + 2) * 0.08)}
                      inEnd={0.23 + 0.14 * ((idx + 2) * 0.08 + 0.34)}
                    />
                  ))}
                </span>
                <span className="flex flex-wrap gap-x-2 sm:gap-x-2.5">
                  {SPLIT_WORDS_3.map((word, idx) => (
                    <ScrollWordSpan
                      key={word}
                      word={word}
                      progress={smoothScrollYProgress}
                      inStart={0.23 + 0.14 * ((idx + 5) * 0.08)}
                      inEnd={0.23 + 0.14 * ((idx + 5) * 0.08 + 0.34)}
                    />
                  ))}
                </span>
              </h2>

              <motion.div
                style={{
                  opacity: splitDetailsOpacity,
                  y: splitDetailsY,
                }}
                className="space-y-2.5 sm:space-y-3.5 max-w-sm will-change-[transform,opacity]"
              >
                <p className="text-[11px] sm:text-[13px] md:text-sm text-[#342A29]/75 leading-relaxed">
                  Founded in 2026, <strong>ANRIKA DIGITAL INNOVATION</strong>{" "}
                  unites bespoke web engineering, Meta advertising, commercial
                  cinema, and SEO under one synchronized studio.
                </p>

                <div className="flex items-center gap-5 sm:gap-7 py-1 text-left">
                  <div>
                    <p className="text-base sm:text-xl font-bold text-[#722F37] leading-tight">
                      2026
                    </p>
                    <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#342A29]/60 font-medium">
                      Established
                    </p>
                  </div>
                  <div className="w-px h-6 bg-[#722F37]/15" />
                  <div>
                    <p className="text-base sm:text-xl font-bold text-[#722F37] leading-tight">
                      03
                    </p>
                    <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#342A29]/60 font-medium">
                      Distinct Offices
                    </p>
                  </div>
                  <div className="w-px h-6 bg-[#722F37]/15" />
                  <div>
                    <p className="text-base sm:text-xl font-bold text-[#722F37] leading-tight">
                      80%
                    </p>
                    <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#342A29]/60 font-medium">
                      Client Reviewed
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection("story")}
                    className="inline-flex items-center gap-2 px-5 py-2 sm:py-2.5 rounded-full bg-[#342A29] hover:bg-[#722F37] text-[#F5EBDD] text-[11px] sm:text-xs font-semibold tracking-wide shadow-md transition-all active:scale-95"
                  >
                    <span>Read Our Story</span>
                  </button>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#342A29] hover:text-[#722F37] bg-[#FAF6EE] hover:bg-[#F5EBDD] border border-[#722F37]/15 px-4 py-2 sm:py-2.5 rounded-full transition-colors"
                  >
                    <span>Our Services</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            </motion.div>

            {/* ======================================== */}
            {/* SHARED ANIMATED CARD DECK STAGE          */}
            {/* ======================================== */}
            <div className="relative w-full h-[195px] sm:h-[245px] md:h-[275px] mt-4 sm:mt-14 flex items-center justify-center">
              {/* Hero Floating Tag 1 (@web-engineering) */}
              <motion.div
                style={{ opacity: heroTagOpacity, y: heroTagY }}
                className="absolute -top-4 sm:-top-2 left-[4%] sm:left-[20%] md:left-[24%] z-30 pointer-events-none"
              >
                <motion.div
                  animate={
                    stage >= 3
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 0, scale: 0.75, y: 12 }
                  }
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  className="relative bg-[#722F37] text-[#F5EBDD] text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full shadow-lg -rotate-3"
                >
                  @web-engineering
                  <span className="absolute -bottom-1 right-4 w-2.5 h-2.5 bg-[#722F37] rotate-45" />
                </motion.div>
              </motion.div>

              {/* Hero Floating Tag 2 (@cinema-studio) */}
              <motion.div
                style={{ opacity: heroTagOpacity, y: heroTagY }}
                className="absolute -top-4 sm:-top-2 right-[4%] sm:right-[20%] md:right-[24%] z-30 pointer-events-none"
              >
                <motion.div
                  animate={
                    stage >= 4
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 0, scale: 0.75, y: 12 }
                  }
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  className="relative bg-[#2E6F5E] text-white text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full shadow-lg rotate-3"
                >
                  @cinema-studio
                  <span className="absolute -bottom-1 left-4 w-2.5 h-2.5 bg-[#2E6F5E] rotate-45" />
                </motion.div>
              </motion.div>

              {/* Phase 2 Floating Tag 1 (@strategy) above Card 1 */}
              <motion.div
                style={{
                  opacity: splitDetailsOpacity,
                  scale: splitTagScale,
                  y: splitTagY,
                }}
                className="hidden sm:block absolute top-[calc(50%-108px)] md:top-[calc(50%-118px)] left-[calc(50%+35px)] lg:left-[calc(50%+65px)] z-30 pointer-events-none"
              >
                <div className="relative bg-[#722F37] text-[#F5EBDD] text-[11px] font-semibold px-3 py-1 rounded-full shadow-lg -rotate-2">
                  @strategy
                  <span className="absolute -bottom-1 right-4 w-2.5 h-2.5 bg-[#722F37] rotate-45" />
                </div>
              </motion.div>

              {/* Phase 2 Floating Tag 2 (@production) above Card 3 */}
              <motion.div
                style={{
                  opacity: splitDetailsOpacity,
                  scale: splitTagScale,
                  y: splitTagY,
                }}
                className="hidden sm:block absolute top-[calc(50%-42px)] md:top-[calc(50%-48px)] left-[calc(50%+210px)] lg:left-[calc(50%+345px)] z-30 pointer-events-none"
              >
                <div className="relative bg-[#342A29] text-[#F5EBDD] text-[11px] font-semibold px-3 py-1 rounded-full shadow-lg rotate-2">
                  @production
                  <span className="absolute -bottom-1 left-4 w-2.5 h-2.5 bg-[#342A29] rotate-45" />
                </div>
              </motion.div>

              {/* Right-Edge Minimal Vertical Scroll Indicator Pill */}
              <motion.div
                style={{
                  opacity: splitDetailsOpacity,
                  x: splitIndicatorX,
                  pointerEvents: splitIndicatorPointer,
                }}
                className="hidden md:flex flex-col items-center gap-1 py-1.5 px-1 rounded-full bg-white/95 border border-[#722F37]/15 shadow-md absolute right-0 lg:right-2 top-1/2 -translate-y-1/2 z-30"
              >
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  aria-label="Back to hero top"
                  className="p-1 text-[#342A29]/60 hover:text-[#722F37] transition-colors"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("story")}
                  aria-label="Scroll to Our Story"
                  className="p-1 text-[#342A29]/60 hover:text-[#722F37] transition-colors"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </motion.div>

              {/* 7 Morphing Cards (GPU MotionValue scroll choreography) */}
              {HERO_SHOWCASE_CARDS.map((card, idx) => (
                <ScrollHeroCard
                  key={card.id}
                  card={card}
                  idx={idx}
                  step={STEPPED_LAYOUT[idx]}
                  stage={stage}
                  viewport={viewport}
                  isHovered={hoveredCard === card.id}
                  smoothProgress={smoothScrollYProgress}
                  onHoverStart={setHoveredCard}
                  onHoverEnd={() => setHoveredCard(null)}
                />
              ))}
            </div>

            {/* ======================== */}
            {/* HERO SUBTITLE & DUAL CTA */}
            {/* ======================== */}
            <motion.div
              style={{
                opacity: subExitOpacity,
                y: subExitY,
                pointerEvents: subExitPointer,
              }}
              className="absolute inset-x-0 bottom-3 sm:bottom-5 z-20 px-4 flex flex-col items-center text-center space-y-3.5 max-w-lg mx-auto will-change-[transform,opacity]"
            >
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={stage >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm text-[#342A29]/75 leading-relaxed"
              >
                ANRIKA DIGITAL INNOVATION unites bespoke web engineering, Meta performance ads, and commercial cinema to help ambitious brands stand out and scale.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={
                  stage >= 3
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 12, scale: 0.94 }
                }
                transition={{
                  duration: 0.45,
                  delay: stage >= 3 ? 0.12 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-wrap items-center justify-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (showcaseRef.current) {
                      const top =
                        showcaseRef.current.offsetTop +
                        showcaseRef.current.offsetHeight * 0.62;
                      window.scrollTo({ top, behavior: "smooth" });
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#342A29] hover:bg-[#722F37] text-[#F5EBDD] text-xs font-semibold tracking-wide shadow-md transition-all active:scale-95"
                >
                  <span>Explore Our Story</span>
                </button>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold text-[#342A29] hover:text-[#722F37] hover:bg-[#722F37]/5 transition-colors"
                >
                  <span>View Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- */}
      {/* 3. OUR STORY — SCROLL-ANIMATED SHOWCASE BANNER             */}
      {/* ---------------------------------------------------------- */}
      <section
        ref={storyRef}
        id="story"
        className="relative py-10 sm:py-14 md:py-20 bg-white border-b border-[#722F37]/15 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-6 sm:space-y-9">
          {/* Header Row: Word-by-word Scroll Headline + Floating @anrika-atelier Tag */}
          <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
            <div className="space-y-2.5 sm:space-y-3.5 max-w-xl">
              <motion.span
                style={{ opacity: storyEyebrowOpacity, y: storyEyebrowY }}
                className="text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-bold text-[#722F37] block will-change-[transform,opacity]"
              >
                02 // OUR STORY
              </motion.span>

              <h2 className="font-editorial-serif text-[28px] sm:text-4xl md:text-[46px] font-semibold tracking-tight leading-[1.2] text-[#342A29] space-y-1 sm:space-y-1.5">
                <span className="flex flex-wrap gap-x-3 sm:gap-x-3.5">
                  {STORY_HEADLINE_1.map((word, idx) => (
                    <ScrollWordSpan
                      key={word}
                      word={word}
                      progress={smoothStoryScrollY}
                      inStart={0.16 + 0.68 * (idx * 0.11)}
                      inEnd={0.16 + 0.68 * (idx * 0.11 + 0.4)}
                    />
                  ))}
                </span>
                <span className="flex flex-wrap gap-x-3 sm:gap-x-3.5 text-[#722F37]">
                  {STORY_HEADLINE_2.map((word, idx) => (
                    <ScrollWordSpan
                      key={word}
                      word={word}
                      progress={smoothStoryScrollY}
                      inStart={0.16 + 0.68 * ((idx + 3) * 0.11)}
                      inEnd={0.16 + 0.68 * ((idx + 3) * 0.11 + 0.4)}
                    />
                  ))}
                </span>
              </h2>
            </div>

            {/* Floating Speech-Bubble Tag (@anrika-atelier) */}
            <motion.div
              style={{
                opacity: storyTagOpacity,
                scale: storyTagScale,
                y: storyTagY,
              }}
              className="self-end mr-2 sm:mr-10 md:mr-20 pointer-events-none will-change-[transform,opacity]"
            >
              <div className="relative bg-[#342A29] text-[#F5EBDD] text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-lg -rotate-3">
                @anrika-atelier
                <span className="absolute -bottom-1 left-4 w-2.5 h-2.5 bg-[#342A29] rotate-45" />
              </div>
            </motion.div>
          </div>

          {/* Wide Editorial Showcase Banner Card (moving frame over fixed-parallax background) */}
          <motion.div
            ref={storyBannerRef}
            style={{
              opacity: storyBannerOpacity,
              y: storyBannerY,
              scale: storyBannerScale,
            }}
            className="relative w-full h-[330px] sm:h-[340px] md:h-[360px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-[#722F37]/15 bg-[#722F37] will-change-[transform,opacity]"
          >
            {/* Fixed-in-place Parallax Background Image Layer */}
            <motion.div
              style={{ y: fixedImageY }}
              className="absolute -top-[35%] left-0 right-0 h-[170%] pointer-events-none"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.chapter}
                  initial={{ opacity: 0.35, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B1110]/95 via-[#241817]/55 to-[#241817]/20 sm:from-[#241817]/85 sm:via-[#342A29]/25 sm:to-[#342A29]/10" />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Top-Left Swatch Indicator */}
            <motion.div
              style={{
                opacity: storyControlsOpacity,
                y: storyControlsTopY,
              }}
              className="absolute top-3.5 left-3.5 sm:top-5 sm:left-5 z-20 bg-white/95 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl shadow-lg flex flex-row sm:flex-col gap-1 sm:gap-1.5 will-change-[transform,opacity]"
            >
              {STORY_SLIDES.map((s, i) => (
                <button
                  key={s.chapter}
                  type="button"
                  onClick={() => setStoryIndex(i)}
                  aria-label={`View ${s.title}`}
                  className={`w-4 h-4 sm:w-6 sm:h-6 rounded-md sm:rounded-lg transition-all ${
                    i === storyIndex
                      ? "bg-[#722F37] scale-100 shadow-sm"
                      : "bg-[#E8DCC6] hover:bg-[#B7A89A] scale-90"
                  }`}
                />
              ))}
            </motion.div>

            {/* Bottom Story Content + Bottom Controls Row */}
            <motion.div
              style={{
                opacity: storyControlsOpacity,
                y: storyControlsBottomY,
              }}
              className="absolute inset-x-4 sm:inset-x-7 bottom-4 sm:bottom-7 z-20 flex flex-col gap-3 will-change-[transform,opacity]"
            >
              {showStoryOverlay && (
                <div className="max-w-xl space-y-1 sm:space-y-1.5 text-[#F5EBDD]">
                  <span className="text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase font-bold text-[#E8DCC6]/85 block">
                    {activeSlide.chapter}
                  </span>
                  <h3 className="font-editorial-serif text-lg sm:text-2xl md:text-3xl font-bold leading-tight">
                    {activeSlide.title}
                  </h3>
                  <p className="text-[11px] sm:text-sm text-[#F5EBDD]/90 leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {activeSlide.caption}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 w-full">
                <button
                  type="button"
                  onClick={() => setShowStoryOverlay((prev) => !prev)}
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#F5EBDD] text-[#342A29] text-[11px] sm:text-xs font-semibold px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-md transition-all active:scale-95"
                >
                  <span>
                    {showStoryOverlay ? "Hide Caption" : "Read Story"}
                  </span>
                </button>

                {/* Bottom-Right Circular Navigation Arrows */}
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous story slide"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-[#F5EBDD] text-[#342A29] hover:text-[#722F37] shadow-lg flex items-center justify-center transition-all active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next story slide"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-[#F5EBDD] text-[#342A29] hover:text-[#722F37] shadow-lg flex items-center justify-center transition-all active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------------------------------------------------------- */}
      {/* 4. TECH & MARKETING STACK (SCROLL-SLIDING STRIP)           */}
      {/* ---------------------------------------------------------- */}
      <section
        ref={trustedRef}
        id="trusted"
        className="relative py-14 sm:py-16 md:py-20 bg-[#FAF6EE] border-b border-[#722F37]/15 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-10">
          {/* Header Row: Left Word-by-Word Reveal + Subtitle, Right < > Arrows */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="space-y-2.5 max-w-xl">
              <span className="text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-bold text-[#722F37] block">
                03 // OUR STACK &amp; CAPABILITIES
              </span>

              <h2 className="font-editorial-serif text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-tight leading-[1.15] text-[#342A29] flex flex-wrap gap-x-2.5 sm:gap-x-3">
                {STACK_HEADLINE_WORDS.map((word, idx) => (
                  <ScrollWordSpan
                    key={word}
                    word={word}
                    progress={smoothTrustedScrollY}
                    inStart={0.42 * (idx * 0.14)}
                    inEnd={0.42 * (idx * 0.14 + 0.45)}
                    className={idx >= 2 ? "text-[#722F37]/85" : ""}
                  />
                ))}
              </h2>

              <motion.p
                style={{
                  opacity: trustedSubOpacity,
                  y: trustedSubY,
                }}
                className="text-xs sm:text-sm text-[#342A29]/70 leading-relaxed will-change-[transform,opacity]"
              >
                We engineer digital flagships, high-ROI Meta campaigns, and
                commercial cinema using modern frameworks and creative tools.
              </motion.p>
            </div>

            {/* Right-aligned < > Slide Controls */}
            <motion.div
              style={{ opacity: trustedSubOpacity }}
              className="flex items-center gap-2 self-start sm:self-end shrink-0"
            >
              <button
                type="button"
                onClick={handleTrustedPrev}
                aria-label="Slide stack left"
                className="w-9 h-9 rounded-full bg-white hover:bg-[#722F37] text-[#342A29] hover:text-[#F5EBDD] border border-[#722F37]/15 shadow-sm flex items-center justify-center transition-all active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleTrustedNext}
                aria-label="Slide stack right"
                className="w-9 h-9 rounded-full bg-white hover:bg-[#722F37] text-[#342A29] hover:text-[#F5EBDD] border border-[#722F37]/15 shadow-sm flex items-center justify-center transition-all active:scale-95"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* Two Staggered Rows of White Rounded App Icon Tiles with Edge Fade Masks */}
          <div className="relative w-full overflow-hidden py-3 space-y-4 sm:space-y-5">
            {/* Soft Left & Right Fade Masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#FAF6EE] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#FAF6EE] to-transparent z-10" />

            {/* Row 1 */}
            <div className="relative flex items-center">
              <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-[#722F37]/10" />
              <motion.div style={{ x: trustedScrollX }} className="w-max relative z-10">
                <motion.div
                  animate={{ x: trustedManualOffset }}
                  transition={{ type: "spring", stiffness: 65, damping: 22 }}
                  className="flex items-center gap-4 sm:gap-6 pr-6"
                >
                  {STACK_ROW_1.map((item) => (
                    <div
                      key={item.id}
                      title={item.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-[#722F37]/10 shadow-[0_8px_24px_-8px_rgba(52,42,41,0.12)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center shrink-0 select-none"
                    >
                      {renderStackIcon(item.icon)}
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </div>

            {/* Row 2 (Staggered & Opposing Scroll Slide) */}
            <div className="relative flex items-center">
              <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-[#722F37]/10" />
              <motion.div style={{ x: trustedScrollXRow2 }} className="w-max relative z-10">
                <motion.div
                  animate={{ x: -trustedManualOffset * 0.7 }}
                  transition={{ type: "spring", stiffness: 65, damping: 22 }}
                  className="flex items-center gap-4 sm:gap-6 pl-8 sm:pl-12 pr-6"
                >
                  {STACK_ROW_2.map((item) => (
                    <div
                      key={item.id}
                      title={item.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-[#722F37]/10 shadow-[0_8px_24px_-8px_rgba(52,42,41,0.12)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center shrink-0 select-none"
                    >
                      {renderStackIcon(item.icon)}
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- */}
      {/* 5 & 6. BRIDGE -> DIAGONAL CASCADE -> VISION & MISSION     */}
      {/* ---------------------------------------------------------- */}
      <section
        ref={bridgeRef}
        id="bridge"
        className="relative w-full h-[275vh] md:h-[330vh] bg-gradient-to-b from-white via-[#FAF6EE] to-[#F5EBDD] border-b border-[#722F37]/15"
      >
        {/* Hash / Scroll Anchor positioned squarely on the Vision & Mission stage */}
        <div
          id="vision-mission"
          aria-hidden="true"
          className="absolute left-0 w-full h-px pointer-events-none"
          style={{ top: "76%" }}
        />

        <div className="sticky top-20 h-[calc(100vh-5rem)] w-full overflow-hidden flex items-center justify-center px-4 sm:px-8 lg:px-12">
          {/* ===================================================== */}
          {/* STAGE A: EDITORIAL BRIDGE STATEMENT & FLOATING TAGS   */}
          {/* ===================================================== */}
          <motion.div
            style={{
              opacity: bridgeExitOpacity,
              y: bridgeExitY,
              pointerEvents: bridgeExitPointer,
            }}
            className="relative max-w-6xl w-full mx-auto flex flex-col items-center justify-center text-center pt-28 sm:pt-16 z-10 will-change-[transform,opacity]"
          >
            {/* Floating Tags (@founders & @creators) */}
            <motion.div
              style={{
                opacity: bridgeTagsOpacity,
                scale: bridgeTagsScale,
                y: bridgeTagsY,
              }}
              className="hidden sm:block absolute left-[10%] md:left-[18%] -top-4 md:-top-5 z-30 pointer-events-none will-change-[transform,opacity]"
            >
              <div className="relative bg-[#342A29] text-[#F5EBDD] text-xs font-semibold px-3.5 py-1 rounded-full shadow-lg -rotate-6">
                @founders
                <span className="absolute -bottom-1 right-4 w-2.5 h-2.5 bg-[#342A29] rotate-45" />
              </div>
            </motion.div>

            <motion.div
              style={{
                opacity: bridgeTagsOpacity,
                scale: bridgeTagsScale,
                y: bridgeTagsY,
              }}
              className="hidden sm:block absolute right-[10%] md:right-[16%] -top-2 md:-top-3 z-30 pointer-events-none will-change-[transform,opacity]"
            >
              <div className="relative bg-[#722F37] text-[#F5EBDD] text-xs font-semibold px-3.5 py-1 rounded-full shadow-lg rotate-6">
                @creators
                <span className="absolute -bottom-1 left-4 w-2.5 h-2.5 bg-[#722F37] rotate-45" />
              </div>
            </motion.div>

            {/* Word-by-word Multi-Line Editorial Statement wrapped around Center Card Deck */}
            <h2 className="relative z-10 font-editorial-serif text-2xl sm:text-3xl md:text-[44px] lg:text-[46px] font-semibold tracking-tight leading-[1.32] text-[#342A29] max-w-6xl space-y-1.5">
              <span className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3">
                {BRIDGE_LINE_1.map((word, idx) => (
                  <React.Fragment key={`${word}-${idx}`}>
                    <ScrollWordSpan
                      word={word}
                      progress={smoothBridgeScrollY}
                      inStart={Math.max(0, (idx * 0.045 - 0.08) / 0.92) * 0.2}
                      inEnd={Math.min(0.22, ((idx * 0.045 + 0.12) / 0.92) * 0.2)}
                    />
                    {idx === 2 && (
                      <span
                        aria-hidden="true"
                        className="hidden sm:inline-block sm:w-44 md:w-64 lg:w-72 shrink-0"
                      />
                    )}
                  </React.Fragment>
                ))}
              </span>

              <span className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3">
                {BRIDGE_LINE_2.map((word, idx) => (
                  <React.Fragment key={`${word}-${idx}`}>
                    <ScrollWordSpan
                      word={word}
                      progress={smoothBridgeScrollY}
                      inStart={Math.max(0, (((idx + 5) * 0.045 - 0.08) / 0.92) * 0.2)}
                      inEnd={Math.min(0.24, (((idx + 5) * 0.045 + 0.12) / 0.92) * 0.2)}
                      className={idx >= 3 ? "text-[#722F37]" : ""}
                    />
                    {idx === 2 && (
                      <span
                        aria-hidden="true"
                        className="hidden sm:inline-block sm:w-44 md:w-64 lg:w-72 shrink-0"
                      />
                    )}
                  </React.Fragment>
                ))}
              </span>

              <span className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 pt-0.5 sm:pt-1">
                {BRIDGE_LINE_3.map((word, idx) => (
                  <React.Fragment key={`${word}-${idx}`}>
                    {idx === 6 && (
                      <motion.span
                        style={{ opacity: bridgeCtaOpacity }}
                        className="inline-flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-[#722F37]/10 text-[#722F37] border border-[#722F37]/20 align-middle"
                      >
                        <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </motion.span>
                    )}
                    {idx === 7 && (
                      <motion.span
                        style={{ opacity: bridgeCtaOpacity }}
                        className="inline-flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-[#342A29] text-[#F5EBDD] align-middle"
                      >
                        <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </motion.span>
                    )}
                    <ScrollWordSpan
                      word={word}
                      progress={smoothBridgeScrollY}
                      inStart={Math.max(0, (((idx + 10) * 0.045 - 0.08) / 0.92) * 0.2)}
                      inEnd={Math.min(0.28, (((idx + 10) * 0.045 + 0.12) / 0.92) * 0.2)}
                    />
                  </React.Fragment>
                ))}
              </span>
            </h2>

            {/* Centered 3 Compact Floating Icon Pills + Minimal Vision & Mission Cue */}
            <motion.div
              style={{
                opacity: bridgeCtaOpacity,
                y: bridgeCtaY,
                pointerEvents: bridgeCtaPointer,
              }}
              className="mt-6 sm:mt-8 flex flex-col items-center gap-2.5 will-change-[transform,opacity]"
            >
              <div className="flex items-center justify-center gap-2.5">
                {[Compass, Layers, Camera].map((PillIcon, idx) => (
                  <div
                    key={idx}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-[#722F37]/15 shadow-sm flex items-center justify-center text-[#342A29]"
                  >
                    <PillIcon className="w-4 h-4 stroke-[1.8]" />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection("vision-mission")}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold text-[#342A29]/65 hover:text-[#722F37] transition-colors"
              >
                <span>Explore Vision &amp; Mission</span>
                <ChevronDown className="w-3 h-3" />
              </button>
            </motion.div>
          </motion.div>

          {/* ===================================================== */}
          {/* STAGE C: VISION & MISSION LEFT PANEL (COPY + ICONS)   */}
          {/* ===================================================== */}
          <motion.div
            style={{
              pointerEvents: visionTextPointer,
            }}
            className="absolute inset-x-4 top-4 sm:inset-x-auto sm:top-auto sm:left-[6%] md:left-[7%] lg:left-[8%] max-w-md z-30 flex flex-col items-start text-left space-y-2.5 sm:space-y-4"
          >
            {/* Circular Outline Icon + Interactive Vision / Mission Tab Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <motion.div
                style={{
                  opacity: visionEyeOpacity,
                  scale: visionEyeScale,
                }}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-[#722F37]/20 shadow-sm flex items-center justify-center text-[#722F37] will-change-[transform,opacity]"
              >
                {activeDirection === "vision" ? (
                  <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </motion.div>

              <motion.div
                style={{
                  opacity: visionTextOpacity,
                  x: visionTextX,
                }}
                className="inline-flex items-center p-1 rounded-full bg-white/90 border border-[#722F37]/15 shadow-sm will-change-[transform,opacity]"
              >
                <button
                  type="button"
                  onClick={() => setActiveDirection("vision")}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    activeDirection === "vision"
                      ? "bg-[#342A29] text-[#F5EBDD] shadow-sm"
                      : "text-[#342A29]/65 hover:text-[#722F37]"
                  }`}
                >
                  Our Vision
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDirection("mission")}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    activeDirection === "mission"
                      ? "bg-[#722F37] text-[#F5EBDD] shadow-sm"
                      : "text-[#342A29]/65 hover:text-[#722F37]"
                  }`}
                >
                  Our Mission
                </button>
              </motion.div>
            </div>

            <motion.div
              style={{
                opacity: visionTextOpacity,
                y: visionTextY,
              }}
              className="w-full space-y-2.5 sm:space-y-4 will-change-[transform,opacity]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDirection}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-2 sm:space-y-3"
                >
                  <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[#722F37] block">
                    {directionData.eyebrow}
                  </span>
                  <h2 className="font-editorial-serif text-2xl sm:text-4xl md:text-[42px] font-semibold tracking-tight leading-tight text-[#342A29]">
                    {directionData.title}
                  </h2>
                  <p className="text-xs sm:text-sm md:text-[15px] text-[#342A29]/80 leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {directionData.statement}
                  </p>
                  <div className="hidden sm:flex items-center gap-2 text-xs text-[#722F37] font-semibold pt-0.5">
                    <Camera className="w-3.5 h-3.5 shrink-0" />
                    <span>{directionData.highlight}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Quick Clickable Preview of Complementary Direction (Mission / Vision) */}
              <button
                type="button"
                onClick={() => setActiveDirection(secondaryDirection)}
                className="hidden sm:flex items-center justify-between gap-3 w-full max-w-sm rounded-2xl bg-white/80 hover:bg-white border border-[#722F37]/15 px-4 py-2.5 text-left transition-all shadow-sm group"
              >
                <div className="min-w-0">
                  <span className="text-[9px] tracking-[0.2em] uppercase font-bold text-[#722F37] block">
                    {secondaryData.title}
                  </span>
                  <p className="text-[11px] text-[#342A29]/70 truncate">
                    {secondaryData.statement}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#722F37] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.div>

            {/* Bottom-Left Floating Cluster of Outline Creative Icons */}
            <div className="hidden md:block relative w-56 h-28 pt-2 pointer-events-none select-none">
              {FLOATING_CRAFT_ICONS.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    style={{
                      left: item.x,
                      top: item.y,
                      opacity: visionIconsOpacity,
                      scale: visionIconsScale,
                      y: visionIconsY,
                      rotate: item.rotate,
                    }}
                    className="absolute w-9 h-9 rounded-full bg-white border border-[#342A29]/15 shadow-sm flex items-center justify-center text-[#342A29]/75 will-change-[transform,opacity]"
                  >
                    <Icon className="w-4 h-4 stroke-[1.75]" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* ===================================================== */}
          {/* SHARED CENTERED COORDINATE STAGE FOR CARDS & FOLDER   */}
          {/* ===================================================== */}
          <div className="absolute inset-0 pointer-events-none">
            {/* STAGE B: DIAGONAL MINI CARD + SPEECH PILL */}
            <motion.div
              style={{
                opacity: diagInfoOpacity,
                scale: diagInfoScale,
                y: diagInfoY,
                left: "50%",
                top: "50%",
                marginLeft:
                  viewport === "mobile"
                    ? -64
                    : viewport === "tablet"
                    ? -235
                    : -380,
                marginTop:
                  viewport === "mobile"
                    ? -128
                    : viewport === "tablet"
                    ? -120
                    : -140,
              }}
              className="absolute w-44 sm:w-52 md:w-56 min-h-[168px] sm:min-h-[208px] rounded-2xl bg-white border border-[#722F37]/12 shadow-[0_20px_48px_-14px_rgba(52,42,41,0.28)] p-4 sm:p-5 flex flex-col justify-between text-left z-30 will-change-[transform,opacity]"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-editorial-serif text-sm sm:text-base font-bold text-[#342A29] leading-tight">
                  Where Strategy
                  <br />
                  Meets Craft
                </p>
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#342A29] text-[#F5EBDD] flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-[#342A29]/70 leading-relaxed pt-4">
                Uniting custom web architecture, Meta growth systems, and studio
                cinema for ambitious brands.
              </p>
            </motion.div>

            {/* Diagonal Speech Pill above Card 3 */}
            <motion.div
              style={{
                opacity: diagInfoOpacity,
                scale: diagInfoScale,
                left: "50%",
                top: "50%",
                marginLeft: viewport === "tablet" ? 85 : 140,
                marginTop: viewport === "tablet" ? -58 : -78,
              }}
              className="hidden sm:block absolute z-30 will-change-[transform,opacity]"
            >
              <div className="relative bg-[#D9822B] text-white text-[10px] font-semibold px-3 py-1 rounded-full shadow-md rotate-2">
                @anrika-atelier
                <span className="absolute -bottom-1 left-4 w-2 h-2 bg-[#D9822B] rotate-45" />
              </div>
            </motion.div>

            {/* STAGE C: STACKED MISSION / VISION FOLDER CHROME FRAME */}
            <motion.div
              style={{
                opacity: visionChromeOpacity,
                y: visionChromeY,
                scale: visionChromeScale,
                pointerEvents: visionChromePointer,
                left: "50%",
                top: "50%",
                width: gridConfig.folderW,
                height: gridConfig.folderH,
                marginLeft: gridConfig.originX - gridConfig.folderW / 2,
                marginTop:
                  gridConfig.originY +
                  gridConfig.folderCenterOffsetY -
                  gridConfig.folderH / 2,
              }}
              className="absolute z-10 will-change-[transform,opacity]"
            >
              {/* Back Stacked Folder Layer */}
              <motion.button
                type="button"
                style={{
                  opacity: visionTextOpacity,
                  y: visionTextY,
                }}
                onClick={() => setActiveDirection(secondaryDirection)}
                className="w-full h-11 rounded-t-2xl bg-[#FAF6EE] hover:bg-white border border-[#722F37]/15 shadow-sm px-4 pt-2 flex items-start justify-between text-left transition-colors cursor-pointer"
              >
                <span className="text-[11px] sm:text-xs font-semibold text-[#342A29]/70 tracking-wide">
                  {secondaryData.title}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#722F37]/15 text-[10px] font-semibold text-[#342A29] shadow-sm">
                  <span>+ Switch</span>
                </span>
              </motion.button>

              {/* Front Folder Body + Slanted Folder Tab Notch Bar */}
              <div
                className="relative -mt-4 w-full rounded-2xl bg-white border border-[#722F37]/15 shadow-[0_22px_50px_-16px_rgba(52,42,41,0.22)] overflow-hidden"
                style={{ height: gridConfig.folderH - gridConfig.folderTopTrim }}
              >
                <div className="relative h-9 sm:h-10 w-full flex items-center justify-between">
                  {/* Stepped Notched Folder Tab Bar */}
                  <div
                    className={`h-full w-[70%] rounded-tl-xl pr-5 flex items-center pl-4 transition-colors duration-300 ${
                      activeDirection === "vision"
                        ? "bg-[#342A29] text-[#F5EBDD]"
                        : "bg-[#722F37] text-[#F5EBDD]"
                    }`}
                    style={{
                      clipPath: "polygon(0 0, 88% 0, 100% 100%, 0 100%)",
                    }}
                  >
                    <span className="text-[11px] sm:text-xs font-semibold tracking-wide truncate">
                      {directionData.title}
                    </span>
                  </div>

                  {/* Thin right accent lip */}
                  <div
                    className={`absolute bottom-0 right-0 h-2.5 w-[38%] transition-colors duration-300 ${
                      activeDirection === "vision"
                        ? "bg-[#342A29]"
                        : "bg-[#722F37]"
                    }`}
                  />

                  <span className="relative z-10 pr-3.5 pb-1 text-[9px] sm:text-[10px] font-semibold text-[#722F37]">
                    6 Disciplines
                  </span>
                </div>
              </div>
            </motion.div>

            {/* THE 6 MORPHING CARDS (Pure GPU MotionValue Choreography) */}
            {BRIDGE_STACK_CARDS.map((card, cardIdx) => (
              <ScrollBridgeCard
                key={card.id}
                card={card}
                cardIdx={cardIdx}
                viewport={viewport}
                gridConfig={gridConfig}
                smoothProgress={smoothBridgeScrollY}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- */}
      {/* 7. DUAL-ARC CREATIVE CULTURE SHOWCASE (Auto-Running Stream)*/}
      {/* ---------------------------------------------------------- */}
      <section
        id="culture"
        ref={cultureRef}
        className="relative py-16 sm:py-24 md:py-28 min-h-[78vh] flex flex-col justify-between gap-10 sm:gap-14 bg-white border-b border-[#722F37]/15 overflow-hidden"
      >
        {/* Top Continuous Curved Wave Row of Rounded Studio Tiles */}
        {renderCultureArcRow(STUDIO_ARC_TOP, "left")}

        {/* Center Word-by-Word Blur-to-Crisp Auto-Reveal */}
        <div className="max-w-2xl mx-auto px-4 sm:px-8 text-center space-y-3 sm:space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 10 }}
            animate={
              isCultureInView
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.75, y: 10 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center will-change-[transform,opacity]"
          >
            <EditorialStar className="w-5 h-5 text-[#342A29]" />
          </motion.div>

          <h2 className="font-editorial-serif text-3xl sm:text-4xl md:text-[46px] font-semibold tracking-tight leading-[1.14] text-[#342A29]">
            {renderBlurRevealLines(cultureHeadlineLines, isCultureInView, 0.12, 0.1)}
          </h2>

          <p className="text-[11px] sm:text-xs text-[#342A29] max-w-sm mx-auto leading-relaxed">
            {cultureSubtitleWords.map((word, idx) => (
              <motion.span
                key={`sub-${idx}-${word}`}
                initial={{ opacity: 0, y: 6 }}
                animate={
                  isCultureInView
                    ? { opacity: 0.68, y: 0 }
                    : { opacity: 0, y: 6 }
                }
                transition={{
                  duration: 0.35,
                  delay: isCultureInView ? 0.55 + idx * 0.035 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block mr-[0.28em] last:mr-0 will-change-[transform,opacity]"
              >
                {word}
              </motion.span>
            ))}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={isCultureInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{
              duration: 0.4,
              delay: isCultureInView ? 0.9 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pt-1 flex justify-center will-change-[transform,opacity]"
          >
            <button
              type="button"
              onClick={() => scrollToSection("values")}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#722F37]/20 bg-[#FAF6EE] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#722F37] hover:bg-[#F5EBDD] transition-colors shadow-xs"
            >
              <span>Our Values</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </motion.div>
        </div>

        {/* Bottom Continuous Curved Wave Row of Rounded Studio Tiles */}
        {renderCultureArcRow(STUDIO_ARC_BOTTOM, "right")}
      </section>

      {/* ---------------------------------------------------------- */}
      {/* 8. CORE VALUES — 2x2 EDITORIAL BENTO SHOWCASE (0239-0285)  */}
      {/* ---------------------------------------------------------- */}
      <section
        id="values"
        ref={valuesRef}
        className="relative py-16 sm:py-20 md:py-24 bg-white border-b border-[#722F37]/15 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[#722F37] block">
              {valuesEyebrowWords.map((word, idx) => (
                <motion.span
                  key={`veye-${idx}-${word}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={
                    isValuesInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 6 }
                  }
                  transition={{
                    duration: 0.42,
                    delay: isValuesInView ? 0.06 + idx * 0.08 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-[0.35em] last:mr-0 will-change-[transform,opacity]"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <h2 className="font-editorial-serif text-3xl sm:text-4xl md:text-[44px] font-semibold text-[#342A29] leading-[1.14]">
              {renderBlurRevealLines(valuesHeadlineLines, isValuesInView, 0.28, 0.22)}
            </h2>
          </div>

          {/* 2-Column Staggered Editorial Bento Grid (matches reference Bento staging) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
            {/* LEFT COLUMN */}
            <div className="space-y-6 lg:space-y-8">
              {/* Bento Card 1: Clean Upper Fanned Deck Canvas + Values 01 & 02 */}
              <motion.div
                initial={{ opacity: 0, y: 48 }}
                animate={isValuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
                transition={{
                  duration: isValuesInView ? 0.85 : 0.25,
                  delay: isValuesInView ? 0.15 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-3xl bg-[#FAF6EE]/75 border border-[#722F37]/10 shadow-sm p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6"
              >
                <div className="relative h-52 sm:h-56 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setBentoDeckStep((prev) => (prev + 1) % 3)}
                    className="absolute top-0 left-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF6EE] hover:bg-[#F5EBDD] text-[11px] font-semibold text-[#342A29] border border-[#722F37]/15 transition-colors cursor-pointer"
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-[#342A29] text-white inline-flex items-center justify-center text-[7px] leading-none">
                      &#9654;
                    </span>
                    <span>Core Standards</span>
                  </button>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
                    animate={
                      isValuesInView
                        ? { opacity: 1, scale: 1, rotate: 6 }
                        : { opacity: 0, scale: 0.7, rotate: 0 }
                    }
                    transition={{
                      duration: isValuesInView ? 0.55 : 0.2,
                      delay: isValuesInView ? 0.65 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute top-4 right-6 sm:right-14 z-30 pointer-events-none"
                  >
                    <div className="bg-[#722F37] text-[#F5EBDD] text-[11px] font-semibold px-3.5 py-1 rounded-full shadow-md relative">
                      @anrika
                      <span className="absolute -bottom-1 left-2.5 w-2 h-2 bg-[#722F37] rotate-45" />
                    </div>
                  </motion.div>
                  {/* Tightly Layered Rotated 3-Card Deck matching Reference Fan */}
                  <div
                    onClick={() => setBentoDeckStep((prev) => (prev + 1) % 3)}
                    className="relative w-40 h-36 flex items-center justify-center mt-4 cursor-pointer"
                  >
                    {bentoMiniDeck.map((item, idx) => {
                      const pos = (idx - bentoDeckStep + 3) % 3;
                      const isFront = pos === 2;
                      const isLeft = pos === 0;
                      const targetX = isFront ? 0 : isLeft ? -18 : 18;
                      const targetY = isFront ? -2 : isLeft ? 4 : 8;
                      const targetRot = isFront ? -3 : isLeft ? -14 : 14;
                      const zIdx = isFront ? 20 : isLeft ? 10 : 5;
                      return (
                        <motion.div
                          key={item.title}
                          initial={{ x: 0, y: 12, rotate: 0, scale: 0.9 }}
                          animate={
                            isValuesInView
                              ? {
                                  x: targetX,
                                  y: targetY,
                                  rotate: targetRot,
                                  scale: isFront ? 1.05 : 0.96,
                                }
                              : { x: 0, y: 12, rotate: 0, scale: 0.9 }
                          }
                          transition={{
                            duration: isValuesInView ? 0.65 : 0.2,
                            delay: isValuesInView ? (isFront ? 0.32 : 0.42) : 0,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ zIndex: zIdx }}
                          className="absolute w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden bg-white p-1 shadow-[0_18px_36px_-10px_rgba(52,42,41,0.34)] border border-[#722F37]/15"
                        >
                          <div className="relative w-full h-full rounded-xl overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              sizes="130px"
                              className="object-cover"
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CORE_VALUES.slice(0, 2).map((val) => {
                      const Icon = val.icon;
                      return (
                        <div key={val.number} className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <Icon className="w-3.5 h-3.5 text-[#722F37] shrink-0" />
                            <span className="text-[10px] font-bold tracking-[0.16em] text-[#722F37]">
                              {val.number}
                            </span>
                            <h3 className="font-editorial-serif text-base font-bold text-[#342A29] leading-tight">
                              {val.title}
                            </h3>
                          </div>
                          <p className="text-xs text-[#342A29]/70 leading-relaxed">
                            {val.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white hover:bg-[#722F37] text-[#342A29] hover:text-[#F5EBDD] border border-[#722F37]/20 text-[11px] font-semibold transition-all"
                  >
                    <span>How it works?</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>

              {/* Bento Card 2: Full-Bleed Top Banner Image + Values 04 & 05 */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl bg-[#FAF6EE]/75 border border-[#722F37]/10 shadow-sm overflow-hidden"
              >
                <div className="relative h-60 sm:h-72 w-full bg-[#342A29]">
                  <Image
                    src="/studio/bento-craft-banner.jpg"
                    alt="Transparent Engineering & Studio Production"
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#342A29]/80 via-[#342A29]/20 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-[#342A29] text-[10px] font-bold shadow-sm">
                      95+ Core Web Vitals
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#722F37] text-[#F5EBDD] text-[10px] font-bold shadow-sm">
                      Zero Vanity Metrics
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:p-10 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CORE_VALUES.slice(3, 5).map((val) => {
                      const Icon = val.icon;
                      return (
                        <div key={val.number} className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <Icon className="w-3.5 h-3.5 text-[#722F37] shrink-0" />
                            <span className="text-[10px] font-bold tracking-[0.16em] text-[#722F37]">
                              {val.number}
                            </span>
                            <h3 className="font-editorial-serif text-base font-bold text-[#342A29] leading-tight">
                              {val.title}
                            </h3>
                          </div>
                          <p className="text-xs text-[#342A29]/70 leading-relaxed">
                            {val.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white hover:bg-[#722F37] text-[#342A29] hover:text-[#F5EBDD] border border-[#722F37]/20 text-[11px] font-semibold transition-all"
                  >
                    <span>Work with us</span>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN (Pushed downward md:mt-24 lg:mt-28 to match exact Bento stagger) */}
            <div className="space-y-6 lg:space-y-8 md:mt-24 lg:mt-28">
              {/* Bento Card 3: Saturated Burgundy Studio Eye Artwork + Motion Streaks + Value 03 */}
              <motion.div
                initial={{ opacity: 0, y: 72 }}
                animate={isValuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 72 }}
                transition={{
                  duration: isValuesInView ? 0.9 : 0.25,
                  delay: isValuesInView ? 0.38 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-3xl bg-[#FAF6EE]/75 border border-[#722F37]/10 shadow-sm overflow-hidden"
              >
                <div className="relative h-64 sm:h-72 w-full bg-gradient-to-br from-[#4D1920] via-[#722F37] to-[#983F4A] flex items-center justify-center p-6 overflow-hidden rounded-t-3xl">
                  {/* Bold Stylized Editorial Studio Orbs (clean crisp vector craft matching frame-0260) */}
                  <div className="absolute -left-12 -top-12 w-48 h-48 rounded-full bg-[#F5EBDD]/15 pointer-events-none" />
                  <div className="absolute right-6 top-5 w-24 h-24 rounded-full border-2 border-[#E8DCC6]/25 pointer-events-none" />
                  <div className="absolute left-10 bottom-5 w-14 h-14 rounded-2xl bg-[#D9822B]/45 rotate-12 pointer-events-none" />
                  <div className="absolute right-10 bottom-8 w-20 h-20 rounded-full bg-[#342A29]/30 pointer-events-none" />

                  {/* Animated Horizontal Speed-Trail Motion Streaks across the Eye */}
                  <div
                    className="anrika-sway-x opacity-65 absolute z-20 top-[40%] left-[8%] w-56 h-4 rounded-full bg-white/25 pointer-events-none"
                  />
                  <div
                    className="anrika-sway-x opacity-55 absolute z-20 bottom-[32%] right-[8%] w-64 h-4 rounded-full bg-[#F5EBDD]/25 pointer-events-none"
                  />
                  <div
                    className="anrika-float-y relative z-10 w-44 h-28 sm:w-52 sm:h-32 rounded-[999px] bg-white shadow-2xl flex items-center justify-center border-4 border-[#F5EBDD]/60"
                  >
                    <div
                      className="anrika-sway-x w-20 h-20 rounded-full bg-[#342A29] flex items-center justify-center shadow-inner"
                    >
                      <div className="w-9 h-9 rounded-full bg-[#722F37] flex items-center justify-center">
                        <div className="w-3.5 h-3.5 rounded-full bg-white translate-x-1 -translate-y-1" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:p-10 space-y-3">
                  {(() => {
                    const val = CORE_VALUES[2];
                    const Icon = val.icon;
                    return (
                      <>
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#722F37]" />
                          <span className="text-[10px] font-bold tracking-[0.18em] text-[#722F37]">
                            {val.number}
                          </span>
                          <h3 className="font-editorial-serif text-lg sm:text-xl font-bold text-[#342A29]">
                            {val.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-[#342A29]/70 leading-relaxed">
                          {val.description}
                        </p>
                      </>
                    );
                  })()}
                  <Link
                    href="/about#story"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#722F37] hover:underline pt-1"
                  >
                    <span>Read more</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>

              {/* Bento Card 4: Minimal Clean Card with Top-Right Emblem + Tall Flush Dark Device Frame */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl bg-[#FAF6EE]/75 border border-[#722F37]/10 shadow-sm pt-7 px-6 sm:px-8 lg:px-10 pb-0 overflow-hidden flex flex-col justify-between min-h-[380px] sm:min-h-[420px]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#722F37]">
                    {CORE_VALUES[5].number} // {CORE_VALUES[5].title}
                  </span>

                  <Link
                    href="/contact"
                    aria-label="Start partnership"
                    className="w-9 h-9 rounded-full bg-[#342A29] hover:bg-[#722F37] text-[#F5EBDD] flex items-center justify-center shadow-sm transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Tall Centered Flush-Bottom Dark Device Frame matching frame-0270 Personal Identity */}
                <div className="mx-auto mt-8 w-60 sm:w-72 rounded-t-[28px] bg-[#241B1A] text-[#F5EBDD] px-6 pt-7 pb-8 shadow-2xl space-y-6">
                  <div className="w-10 h-1 rounded-full bg-white/15 mx-auto" />
                  <div className="space-y-3 text-center py-2">
                    <div className="h-2 w-24 rounded-full bg-white/10 blur-[1px] mx-auto" />
                    <div className="h-2 w-32 rounded-full bg-white/10 blur-[1px] mx-auto" />
                    <p className="font-editorial-serif text-xl sm:text-2xl font-bold text-white py-1.5 tracking-tight">
                      Long-Term Alliance
                    </p>
                    <div className="h-2 w-36 rounded-full bg-white/10 blur-[1px] mx-auto" />
                    <div className="h-2 w-28 rounded-full bg-white/10 blur-[1px] mx-auto" />
                  </div>
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-[#E8DCC6]/80">
                    <span>Est. 2026</span>
                    <span>80% Client Reviewed</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- */}
      {/* 9. STRATEGIC OBJECTIVES (bottom_hero frame-0278 -> 0304)   */}
      {/* ---------------------------------------------------------- */}
      <section
        id="objectives"
        ref={objectivesRef}
        className="relative py-16 sm:py-20 md:py-24 bg-white border-b border-[#722F37]/15 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Info Top + Bottom-Left Navigation Arrows */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
              <div className="space-y-3">
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={
                    isObjectivesInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 6 }
                  }
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[10px] tracking-[0.22em] uppercase font-bold text-[#722F37] block"
                >
                  06 // STRATEGIC OBJECTIVES
                </motion.span>
                <h2 className="font-editorial-serif text-3xl sm:text-4xl font-semibold text-[#342A29] leading-tight">
                  {renderBlurRevealLines(
                    [
                      ["Delivering", "Growth"],
                      ["For", "Every", "Brand"],
                    ],
                    isObjectivesInView,
                    0.08,
                    0.1,
                    0
                  )}
                </h2>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={
                    isObjectivesInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 8 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: isObjectivesInView ? 0.3 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-xs text-[#342A29]/70 leading-relaxed max-w-xs"
                >
                  Four concrete client commitments powering web architecture,
                  Meta performance funnels, studio cinema, and organic search.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={isObjectivesInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{
                  duration: isObjectivesInView ? 0.45 : 0.2,
                  delay: isObjectivesInView ? 0.55 : 0,
                }}
                className="flex items-center gap-2.5 pt-2"
              >
                <button
                  type="button"
                  onClick={handlePrevObjective}
                  disabled={objectiveIndex === 0}
                  aria-label="Previous objective"
                  className="w-9 h-9 rounded-full bg-[#FAF6EE] hover:bg-[#722F37] disabled:opacity-35 text-[#342A29] hover:text-[#F5EBDD] border border-[#722F37]/15 flex items-center justify-center transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextObjective}
                  disabled={objectiveIndex === STRATEGIC_OBJECTIVES.length - 1}
                  aria-label="Next objective"
                  className="w-9 h-9 rounded-full bg-[#FAF6EE] hover:bg-[#722F37] disabled:opacity-35 text-[#342A29] hover:text-[#F5EBDD] border border-[#722F37]/15 flex items-center justify-center transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Right Top-Right CTA + Unblurring 4-Card Row (bottom_hero frame-0283..0304) + Progress Bar */}
            <div className="lg:col-span-8 flex flex-col space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={
                  isObjectivesInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.94 }
                }
                transition={{
                  duration: 0.45,
                  delay: isObjectivesInView ? 0.15 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex justify-end"
              >
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] text-[11px] font-semibold tracking-wide shadow-sm transition-all"
                >
                  <span>View All</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {STRATEGIC_OBJECTIVES.map((obj, idx) => {
                  const meta = OBJECTIVE_CARDS_META[idx];
                  const isActive = idx === objectiveIndex;
                  return (
                    <motion.button
                      type="button"
                      key={obj.number}
                      onClick={() => setObjectiveIndex(idx)}
                      initial={{ opacity: 0, y: 18, scale: 0.94 }}
                      animate={
                        isObjectivesInView
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 18, scale: 0.94 }
                      }
                      transition={{
                        duration: 0.5,
                        delay: isObjectivesInView ? 0.12 + idx * 0.08 : 0,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="w-full text-left space-y-3 group focus:outline-none will-change-[transform,opacity]"
                    >
                      <div
                        className={`relative aspect-square w-full rounded-2xl overflow-hidden bg-[#FAF6EE] border transition-all duration-300 ${
                          isActive
                            ? "border-[#722F37]/45 shadow-md ring-2 ring-[#722F37]/15"
                            : "border-[#722F37]/10 shadow-sm opacity-90 group-hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={meta.image}
                          alt={obj.title}
                          fill
                          sizes="(max-width: 768px) 48vw, 220px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#342A29]/90 via-[#342A29]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 space-y-1">
                          {obj.outcomes.map((outcome) => (
                            <div
                              key={outcome}
                              className="flex items-start gap-1 text-[9px] text-[#F5EBDD] font-medium leading-tight"
                            >
                              <CheckCircle2 className="w-3 h-3 text-[#E8DCC6] shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{outcome}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="px-0.5">
                        <h3 className="font-editorial-serif text-xs sm:text-sm font-bold text-[#342A29] leading-snug truncate">
                          {meta.tag}
                        </h3>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Minimal Bottom Progress Bar Track matching bottom_hero frame-0293..0304 */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={
                  isObjectivesInView
                    ? { opacity: 1, scaleX: 1 }
                    : { opacity: 0, scaleX: 0 }
                }
                transition={{
                  duration: isObjectivesInView ? 0.55 : 0.2,
                  delay: isObjectivesInView ? 0.58 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left" }}
                className="relative w-full h-[2px] rounded-full bg-[#E8DCC6] overflow-hidden mt-1"
              >
                <motion.div
                  animate={{
                    left: `${
                      (objectiveIndex / STRATEGIC_OBJECTIVES.length) * 100
                    }%`,
                  }}
                  transition={{ type: "spring", stiffness: 160, damping: 24 }}
                  className="absolute top-0 bottom-0 w-1/4 bg-[#342A29] rounded-full"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- */}
      {/* 10. APP DOCK -> NARROWING HERO -> 5x3 MOSAIC & MARQUEE     */}
      {/* ---------------------------------------------------------- */}
      <section
        ref={marqueeRef}
        className="relative pb-16 sm:pb-24 bg-white border-b border-[#722F37]/15 overflow-x-clip"
      >
        {/* Scroll-Driven Transition from 06 // STRATEGIC OBJECTIVES to 5x3 Photo Gallery */}
        <div ref={mosaicRef} className="relative h-auto sm:h-[240vh]">
          <div className="sm:sticky sm:top-0 sm:h-screen sm:overflow-hidden flex items-center justify-center pt-10 sm:pt-20 pb-8 sm:pb-0">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative flex flex-col sm:flex-row items-center justify-center">
              {/* 7-Icon Centered Floating App Dock */}
              <motion.div
                style={
                  viewport === "mobile"
                    ? { opacity: 1 }
                    : {
                        opacity: dockFadeOpacity,
                        y: dockFadeY,
                        scale: dockFadeScale,
                        x: "-50%",
                      }
                }
                className="pointer-events-none mb-4 sm:mb-0 sm:absolute sm:top-[-14%] sm:left-1/2 z-40 flex items-center justify-center gap-2 sm:gap-3 px-4 py-2 rounded-2xl bg-white/95 shadow-lg border border-[#722F37]/10 will-change-[transform,opacity]"
              >
                <div className="w-6 h-6 rounded-lg bg-[#FAF6EE] flex items-center justify-center text-[#342A29]/60 border border-[#722F37]/10">
                  <Sparkles className="w-3 h-3" />
                </div>
                <div className="w-8 h-8 rounded-xl bg-[#FAF6EE] flex items-center justify-center text-[#342A29]/75 border border-[#722F37]/10">
                  <PenTool className="w-3.5 h-3.5" />
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#FAF6EE] flex items-center justify-center text-[#722F37] border border-[#722F37]/10">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#722F37] text-[#F5EBDD] flex items-center justify-center shadow-md">
                  <EditorialStar className="w-6 h-6" />
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#FAF6EE] flex items-center justify-center text-[#342A29]/75 border border-[#722F37]/10">
                  <Camera className="w-4 h-4" />
                </div>
                <div className="w-8 h-8 rounded-xl bg-[#FAF6EE] flex items-center justify-center text-[#722F37] border border-[#722F37]/10">
                  <TrendingUp className="w-3.5 h-3.5" />
                </div>
                <div className="w-6 h-6 rounded-lg bg-[#FAF6EE] flex items-center justify-center text-[#342A29]/60 border border-[#722F37]/10">
                  <Zap className="w-3 h-3" />
                </div>
              </motion.div>

              {/* Full-Width Staggered Column-Arch 5x3 Photo Gallery */}
              <div className="relative w-full py-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-5">
                  {SPOTLIGHT_MOSAIC.map((tile, idx) => {
                    if (idx === 7) {
                      return (
                        <div
                          key="anrika-center-spotlight"
                          className="relative col-span-2 sm:col-span-1 h-52 sm:h-52 md:h-56 flex items-center justify-center z-30"
                        >
                          <motion.div
                            style={
                              viewport === "mobile"
                                ? { width: "100%", height: "100%" }
                                : {
                                    width: centerWidthMV,
                                    height: centerHeightMV,
                                    y: centerArchY,
                                  }
                            }
                            className="relative md:absolute rounded-3xl overflow-hidden bg-[#722F37] shadow-[0_28px_60px_-14px_rgba(52,42,41,0.52)] border-2 border-white group will-change-[transform,width,height]"
                          >
                            <Image
                              src="/studio/atelier-spotlight.jpg"
                              alt="Anrika Creative Studio"
                              fill
                              sizes="(max-width: 768px) 100vw, 680px"
                              className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#342A29]/90 via-[#722F37]/20 to-transparent" />
                            <motion.div
                              style={
                                viewport === "mobile"
                                  ? { opacity: 1, scale: 1, rotate: -3 }
                                  : {
                                      opacity: anrikaBubbleOpacity,
                                      scale: anrikaBubbleScale,
                                      rotate: anrikaBubbleRot,
                                    }
                              }
                              className="absolute top-[42%] left-4 will-change-[transform,opacity]"
                            >
                              <span className="inline-block bg-[#D9822B] text-white text-[10px] font-semibold px-3 py-1 rounded-full shadow-md relative">
                                @anrika
                                <span className="absolute -bottom-1 left-2.5 w-2 h-2 bg-[#D9822B] rotate-45" />
                              </span>
                            </motion.div>
                            <motion.div
                              style={
                                viewport === "mobile"
                                  ? { opacity: 1, scale: 1 }
                                  : {
                                      opacity: spotlightMetaOpacity,
                                      scale: spotlightMetaScale,
                                    }
                              }
                              className="absolute top-3.5 right-3.5 will-change-[transform,opacity]"
                            >
                              <span className="inline-flex items-center gap-1 bg-white/95 text-[#342A29] text-[10px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
                                <Heart className="w-3 h-3 text-[#722F37] fill-[#722F37]" />
                                <span>Studio</span>
                              </span>
                            </motion.div>
                            <motion.div
                              style={
                                viewport === "mobile"
                                  ? { opacity: 1 }
                                  : {
                                      opacity: spotlightMetaOpacity,
                                      y: spotlightMetaY,
                                    }
                              }
                              className="absolute bottom-4 left-4 right-4 flex items-center gap-2.5 text-left text-white will-change-[transform,opacity]"
                            >
                              <div className="w-8 h-8 rounded-full bg-white/20 border border-white/40 flex items-center justify-center text-xs font-bold shrink-0">
                                A
                              </div>
                              <div>
                                <p className="font-editorial-serif text-sm sm:text-base font-bold leading-tight">
                                  Anrika Atelier
                                </p>
                                <p className="text-[10px] text-[#E8DCC6]/85">
                                  Web · Paid Media · Cinema
                                </p>
                              </div>
                            </motion.div>
                          </motion.div>
                        </div>
                      );
                    }

                    return (
                      <ScrollMosaicTile
                        key={tile.id}
                        tile={tile}
                        idx={idx}
                        viewport={viewport}
                        smoothProgress={smoothMosaicScrollY}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-20 sm:space-y-28 pt-12 sm:pt-16">

          {/* Partnership Models Row + 3 Square Fanned Cards (frame-0365) */}
          <div ref={tiersRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-2.5">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  isTiersInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{
                  duration: isTiersInView ? 0.45 : 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-8 h-8 rounded-lg bg-[#342A29] flex items-center justify-center text-[#F5EBDD] shadow-sm"
              >
                <HeartHandshake className="w-4 h-4" />
              </motion.div>
              <h3 className="font-editorial-serif text-2xl sm:text-3xl font-bold text-[#342A29]">
                {renderBlurRevealLines(
                  [["Studio", "Engagement"]],
                  isTiersInView,
                  0.08,
                  0.16
                )}
              </h3>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={
                  isTiersInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 8 }
                }
                transition={{
                  duration: 0.45,
                  delay: isTiersInView ? 0.25 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-xs sm:text-sm text-[#342A29]/70 leading-relaxed max-w-sm"
              >
                Offering clients tailored collaboration paths—from focused web
                launch sprints to dedicated ongoing retainers.
              </motion.p>
            </div>

            <div className="lg:col-span-7 flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-end gap-3 sm:gap-0 sm:-space-x-3">
              {PARTNERSHIP_TIERS.map((tier, idx) => (
                <motion.div
                  key={tier.id}
                  initial={{ opacity: 0, y: 24, rotate: 0, scale: 0.92 }}
                  animate={
                    isTiersInView
                      ? {
                          opacity: 1,
                          y: 0,
                          rotate: viewport === "mobile" ? 0 : tier.rotate,
                          scale: tier.featured && viewport !== "mobile" ? 1.07 : 1,
                        }
                      : { opacity: 0, y: 24, rotate: 0, scale: 0.92 }
                  }
                  transition={{
                    duration: isTiersInView ? 0.65 : 0.2,
                    delay: isTiersInView ? 0.18 + idx * 0.1 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative w-full sm:w-44 md:w-48 h-44 sm:h-48 rounded-2xl p-5 shadow-xl border flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5 hover:z-20 ${
                    tier.featured
                      ? "bg-[#722F37] text-[#F5EBDD] border-[#722F37] z-10"
                      : "bg-white text-[#342A29] border-[#722F37]/10"
                  }`}
                >
                  {tier.badge && (
                    <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full bg-white text-[#722F37] text-[10px] font-bold shadow-md rotate-6 border border-[#722F37]/15">
                      {tier.badge}
                    </span>
                  )}
                  <div>
                    <span
                      className={`text-[10px] uppercase tracking-wider font-semibold block ${
                        tier.featured ? "text-[#E8DCC6]/80" : "text-[#722F37]"
                      }`}
                    >
                      {tier.eyebrow}
                    </span>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-3xl sm:text-4xl font-bold tracking-tight">
                        {tier.metric}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          tier.featured ? "text-[#E8DCC6]/85" : "text-[#342A29]/65"
                        }`}
                      >
                        /{tier.unit}
                      </span>
                    </div>
                    <p className="font-editorial-serif text-sm font-bold mt-1">
                      {tier.title}
                    </p>
                  </div>
                  <p
                    className={`text-[10px] leading-relaxed ${
                      tier.featured ? "text-[#F5EBDD]/85" : "text-[#342A29]/55"
                    }`}
                  >
                    {tier.subtitle}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Kinetic Warm Chartreuse Marquee Banner + Glowing Craft Icons */}
          <div className="relative rounded-[28px] bg-[#E9F266] border border-[#342A29]/10 py-9 sm:py-11 min-h-[290px] sm:min-h-[340px] flex flex-col justify-between overflow-hidden shadow-sm">
            <div className="relative overflow-hidden pt-2">
              <div
                className="anrika-marquee-fast flex items-center w-max text-3xl sm:text-4xl md:text-[46px] font-editorial-serif font-bold tracking-tight text-[#342A29] whitespace-nowrap select-none"
              >
                {[0, 1].map((dupIdx) => (
                  <div key={`km-${dupIdx}`} className="flex items-center gap-6 pr-6">
                    <span>Built for ambition</span>
                    <span className="inline-block relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden border-2 border-white shadow-md">
                      <Image
                        src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop"
                        alt="Studio Portrait"
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </span>
                    <span>Inspired by people</span>
                    <span className="inline-flex flex-col items-center">
                      <span className="inline-block relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden border-2 border-white shadow-md">
                        <Image
                          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=200&auto=format&fit=crop"
                          alt="Campaign Shoot"
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </span>
                      <span className="text-[8px] font-sans font-bold tracking-widest uppercase text-[#342A29]/75 mt-0.5">
                        2026
                      </span>
                    </span>
                    <span>Engineered to convert</span>
                    <span className="inline-block relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden border-2 border-white shadow-md">
                      <Image
                        src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=200&auto=format&fit=crop"
                        alt="Brand Craft"
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </span>
                    <span>Anrika Studio</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Staggered Constellation of White Outline Craft Icons with Radial Glow Halos along bottom */}
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 px-6 sm:px-12 pt-12">
              {FLOATING_CRAFT_ICONS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={`marquee-${item.id}`}
                    initial={{ opacity: 0, y: 20, scale: 0.78 }}
                    whileInView={{
                      opacity: 1,
                      y: idx % 2 === 1 ? 8 : -10,
                      scale: 1,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ rotate: item.rotate }}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border border-white shadow-[0_0_28px_10px_rgba(255,255,255,0.92)] flex items-center justify-center text-[#342A29]"
                  >
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* 11. DUAL ACTION CARDS (frame-0410 proportions)             */}
          {/* ---------------------------------------------------------- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Left Rich Visual Card: Meet Our Studio */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[420px] sm:min-h-[470px] rounded-3xl overflow-hidden bg-[#722F37] text-[#F5EBDD] p-7 sm:p-10 shadow-xl flex flex-col justify-end group"
            >
              <Image
                src="/studio/team-creative.jpg"
                alt="Meet Anrika Studio"
                fill
                sizes="(max-width: 768px) 100vw, 580px"
                className="object-cover object-center opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#342A29]/95 via-[#722F37]/45 to-transparent" />

              <div className="relative z-10 space-y-4 max-w-sm">
                <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center">
                  <PenTool className="w-4 h-4 text-[#F5EBDD]" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-bold leading-tight">
                    Meet our
                    <br />
                    creative team
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5EBDD]/85 leading-relaxed">
                    Collaborate directly with our engineers, strategists, and
                    filmmakers across three distinct offices.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F5EBDD] text-[#342A29] text-xs font-semibold shadow-md transition-all active:scale-95"
                >
                  <span>Let&apos;s Meet</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>

            {/* Right Clean White Editorial Card with Bold Studio Sculpture Visual */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[420px] sm:min-h-[470px] rounded-3xl overflow-hidden bg-white text-[#342A29] border border-[#722F37]/12 p-7 sm:p-10 shadow-sm flex flex-col justify-end group"
            >
              {/* Sculptural 3D Ribbon Sculpture on Pure White Background (frame-0410) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-6 w-72 h-72 sm:w-96 sm:h-96 group-hover:scale-105 transition-transform duration-700"
              >
                <Image
                  src="/studio/archive-sculpture.jpg"
                  alt=""
                  fill
                  sizes="384px"
                  className="object-contain object-right-top"
                />
              </div>

              <div className="relative z-10 space-y-4 max-w-sm">
                <div className="w-9 h-9 rounded-full bg-[#FAF6EE] border border-[#722F37]/20 flex items-center justify-center text-[#722F37]">
                  <Camera className="w-4 h-4" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-bold leading-tight">
                    Archive
                    <br />
                    of our works
                  </h3>
                  <p className="text-xs sm:text-sm text-[#342A29]/75 leading-relaxed">
                    Explore flagship websites, Meta growth campaigns, and
                    cinema-grade brand storytelling shipped for ambitious teams.
                  </p>
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#342A29] hover:bg-[#722F37] text-[#F5EBDD] text-xs font-semibold shadow-md transition-all active:scale-95"
                >
                  <span>Archive</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
