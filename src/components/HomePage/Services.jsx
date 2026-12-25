import React, { useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  WebArt,
  MobileArt,
  MvpArt,
  wireframeStyles,
} from "./ServicesBento";
import { SERVICES_DATA } from "../../data/services";

const extraWireframeStyles = `
/* ================= Card 03: AI & ML Art ================= */
@keyframes wfAiSynapse {
  0%, 4% { stroke-dashoffset: 100; opacity: 0; }
  6% { opacity: 0.45; }
  20%, 88% { stroke-dashoffset: 0; opacity: 0.45; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfAiNode {
  0% { stroke-dashoffset: 100; opacity: 0; }
  3% { opacity: 1; }
  12%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfAiCoreRing {
  0%, 12% { stroke-dashoffset: 100; opacity: 0; transform: scale(0.9); }
  14% { opacity: 0.35; }
  22% { stroke-dashoffset: 0; opacity: 0.35; transform: scale(1); }
  74% { transform: scale(1); opacity: 0.35; }
  80% { transform: scale(1.1); opacity: 0.55; }
  85% { transform: scale(1); opacity: 0.35; }
  88% { opacity: 0.35; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; transform: scale(0.9); }
}
@keyframes wfAiCore {
  0%, 14% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  16% { opacity: 1; }
  24% { stroke-dashoffset: 0; fill-opacity: 0; }
  28%, 88% { stroke-dashoffset: 0; fill-opacity: 0.14; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}
@keyframes wfAiOutBox {
  0%, 24% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  26% { opacity: 1; }
  35% { stroke-dashoffset: 0; fill-opacity: 0; }
  39%, 88% { stroke-dashoffset: 0; fill-opacity: 0.08; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}
@keyframes wfAiOutLine1 {
  0%, 31% { stroke-dashoffset: 100; opacity: 0; }
  33% { opacity: 1; }
  39%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfAiOutLine2 {
  0%, 35% { stroke-dashoffset: 100; opacity: 0; }
  37% { opacity: 0.85; }
  43%, 88% { stroke-dashoffset: 0; opacity: 0.85; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfAiChart {
  0%, 38% { stroke-dashoffset: 100; opacity: 0; }
  40% { opacity: 1; }
  50%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

/* ================= Card 04: UI/UX & Product Design Art ================= */
@keyframes wfDesCanvas {
  0% { stroke-dashoffset: 100; opacity: 0; }
  2% { opacity: 1; }
  12%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfDesBar {
  0%, 6% { stroke-dashoffset: 100; opacity: 0; }
  8% { opacity: 0.55; }
  15%, 88% { stroke-dashoffset: 0; opacity: 0.55; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfDesPanel {
  0%, 10% { stroke-dashoffset: 100; opacity: 0; }
  12% { opacity: 0.7; }
  20%, 88% { stroke-dashoffset: 0; opacity: 0.7; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfDesSwatch {
  0%, 15% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  17% { opacity: 1; }
  24% { stroke-dashoffset: 0; fill-opacity: 0; }
  28%, 88% { stroke-dashoffset: 0; fill-opacity: 0.16; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}
@keyframes wfDesFrame {
  0%, 20% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  22% { opacity: 1; }
  31% { stroke-dashoffset: 0; fill-opacity: 0; }
  36%, 88% { stroke-dashoffset: 0; fill-opacity: 0.08; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}
@keyframes wfDesBezier {
  0%, 28% { stroke-dashoffset: 100; opacity: 0; }
  30% { opacity: 1; }
  42%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfDesHandles {
  0%, 34% { stroke-dashoffset: 100; opacity: 0; }
  36% { opacity: 0.65; }
  46%, 88% { stroke-dashoffset: 0; opacity: 0.65; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfDesCursor {
  0%, 42% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; transform: translate(4px, 4px); }
  45% { opacity: 1; }
  52% { stroke-dashoffset: 0; fill-opacity: 0.2; transform: translate(0, 0); opacity: 1; }
  74% { transform: translate(0, 0); }
  80% { transform: translate(-3px, -3px); }
  86% { transform: translate(0, 0); }
  88% { opacity: 1; stroke-dashoffset: 0; fill-opacity: 0.2; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; transform: translate(4px, 4px); }
}

/* ================= Card 05: Cloud, Backend & Infrastructure Art ================= */
@keyframes wfCldCanopy {
  0% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  2% { opacity: 1; }
  14% { stroke-dashoffset: 0; fill-opacity: 0; }
  19%, 88% { stroke-dashoffset: 0; fill-opacity: 0.1; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}
@keyframes wfCldBus {
  0%, 10% { stroke-dashoffset: 100; opacity: 0; }
  12% { opacity: 0.6; }
  22%, 88% { stroke-dashoffset: 0; opacity: 0.6; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfCldServer {
  0%, 18% { stroke-dashoffset: 100; opacity: 0; }
  20% { opacity: 1; }
  30%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfCldLine {
  0%, 25% { stroke-dashoffset: 100; opacity: 0; }
  27% { opacity: 0.65; }
  35%, 88% { stroke-dashoffset: 0; opacity: 0.65; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfCldBadge {
  0%, 30% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; transform: scale(0.92); }
  32% { opacity: 1; }
  40% { stroke-dashoffset: 0; fill-opacity: 0; transform: scale(1); }
  44% { stroke-dashoffset: 0; fill-opacity: 0.16; opacity: 1; transform: scale(1); }
  75% { transform: scale(1); }
  81% { transform: scale(1.07); }
  86% { transform: scale(1); }
  88% { stroke-dashoffset: 0; fill-opacity: 0.16; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; transform: scale(0.92); }
}
@keyframes wfCldCheck {
  0%, 38% { stroke-dashoffset: 100; opacity: 0; }
  40% { opacity: 1; }
  47%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

/* ================= Card 06: Branding & Digital Presence Art ================= */
@keyframes wfBrdSheet {
  0% { stroke-dashoffset: 100; opacity: 0; }
  2% { opacity: 1; }
  13%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfBrdMark {
  0%, 10% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  12% { opacity: 1; }
  21% { stroke-dashoffset: 0; fill-opacity: 0; }
  26%, 88% { stroke-dashoffset: 0; fill-opacity: 0.12; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}
@keyframes wfBrdSwatch {
  0%, 18% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  20% { opacity: 1; }
  28% { stroke-dashoffset: 0; fill-opacity: 0; }
  32%, 88% { stroke-dashoffset: 0; fill-opacity: 0.18; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}
@keyframes wfBrdLines {
  0%, 22% { stroke-dashoffset: 100; opacity: 0; }
  24% { opacity: 0.65; }
  33%, 88% { stroke-dashoffset: 0; opacity: 0.65; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}
@keyframes wfBrdCard {
  0%, 28% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; transform: translateY(3px); }
  30% { opacity: 1; }
  38% { stroke-dashoffset: 0; fill-opacity: 0; transform: translateY(0); }
  42% { stroke-dashoffset: 0; fill-opacity: 0.08; opacity: 1; transform: translateY(0); }
  75% { transform: translateY(0); }
  81% { transform: translateY(-3px); }
  86% { transform: translateY(0); }
  88% { stroke-dashoffset: 0; fill-opacity: 0.08; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; transform: translateY(3px); }
}
@keyframes wfBrdTrend {
  0%, 36% { stroke-dashoffset: 100; opacity: 0; }
  38% { opacity: 1; }
  48%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

/* AI Art Classes */
.wf-ai-synapse-anim { animation-name: wfAiSynapse; }
.wf-ai-node-anim { animation-name: wfAiNode; }
.wf-ai-core-ring-anim { animation-name: wfAiCoreRing; transform-box: fill-box; transform-origin: center; }
.wf-ai-core-anim { animation-name: wfAiCore; fill-opacity: 0; filter: drop-shadow(0 0 4px rgba(53, 127, 32, 0.45)); }
.wf-ai-out-box-anim { animation-name: wfAiOutBox; fill-opacity: 0; }
.wf-ai-out-l1-anim { animation-name: wfAiOutLine1; }
.wf-ai-out-l2-anim { animation-name: wfAiOutLine2; }
.wf-ai-chart-anim { animation-name: wfAiChart; }

/* Design Art Classes */
.wf-des-canvas-anim { animation-name: wfDesCanvas; }
.wf-des-bar-anim { animation-name: wfDesBar; }
.wf-des-panel-anim { animation-name: wfDesPanel; }
.wf-des-swatch-anim { animation-name: wfDesSwatch; fill-opacity: 0; }
.wf-des-frame-anim { animation-name: wfDesFrame; fill-opacity: 0; }
.wf-des-bezier-anim { animation-name: wfDesBezier; }
.wf-des-handles-anim { animation-name: wfDesHandles; }
.wf-des-cursor-anim { animation-name: wfDesCursor; fill-opacity: 0; transform-box: fill-box; transform-origin: center; filter: drop-shadow(0 0 3px rgba(53, 127, 32, 0.4)); }

/* Cloud Art Classes */
.wf-cld-canopy-anim { animation-name: wfCldCanopy; fill-opacity: 0; }
.wf-cld-bus-anim { animation-name: wfCldBus; }
.wf-cld-server-anim { animation-name: wfCldServer; }
.wf-cld-line-anim { animation-name: wfCldLine; }
.wf-cld-badge-anim { animation-name: wfCldBadge; fill-opacity: 0; transform-box: fill-box; transform-origin: center; filter: drop-shadow(0 0 4px rgba(53, 127, 32, 0.4)); }
.wf-cld-check-anim { animation-name: wfCldCheck; }

/* Branding Art Classes */
.wf-brd-sheet-anim { animation-name: wfBrdSheet; }
.wf-brd-mark-anim { animation-name: wfBrdMark; fill-opacity: 0; }
.wf-brd-swatch-anim { animation-name: wfBrdSwatch; fill-opacity: 0; }
.wf-brd-lines-anim { animation-name: wfBrdLines; }
.wf-brd-card-anim { animation-name: wfBrdCard; fill-opacity: 0; }
.wf-brd-trend-anim { animation-name: wfBrdTrend; }

@media (prefers-reduced-motion: reduce) {
  .wf-ai-core-anim { fill-opacity: 0.14 !important; }
  .wf-ai-out-box-anim, .wf-des-frame-anim, .wf-brd-card-anim { fill-opacity: 0.08 !important; }
  .wf-des-swatch-anim, .wf-cld-badge-anim { fill-opacity: 0.16 !important; }
  .wf-des-cursor-anim { fill-opacity: 0.2 !important; }
  .wf-cld-canopy-anim { fill-opacity: 0.1 !important; }
  .wf-brd-mark-anim { fill-opacity: 0.12 !important; }
  .wf-brd-swatch-anim { fill-opacity: 0.18 !important; }
}
`;

const wireSvgProps = {
  viewBox: "0 0 240 140",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
  className: "h-auto w-full wf-svg-root",
};

function AiArt() {
  return (
    <svg {...wireSvgProps}>
      {/* Neural Graph Connections */}
      <path
        d="M44 42L104 34L160 48M44 42L104 70L160 48M44 98L104 70L160 94M44 98L104 106L160 94M104 34L160 94M104 106L160 48"
        pathLength="100"
        className="wf-anim-line wf-ai-synapse-anim"
      />
      {/* Input Layer Nodes */}
      <circle cx="44" cy="42" r="8" pathLength="100" className="wf-anim-line wf-ai-node-anim" />
      <circle cx="44" cy="98" r="8" pathLength="100" className="wf-anim-line wf-ai-node-anim" />
      {/* Hidden Layer Nodes */}
      <circle cx="104" cy="34" r="7" pathLength="100" className="wf-anim-line wf-ai-node-anim" />
      <circle cx="104" cy="106" r="7" pathLength="100" className="wf-anim-line wf-ai-node-anim" />
      {/* Center Glowing AI Core */}
      <g className="transition-transform duration-500 ease-out group-hover/wire:-translate-y-1">
        <circle
          cx="104"
          cy="70"
          r="17"
          stroke="#357f20"
          strokeDasharray="4 4"
          pathLength="100"
          className="wf-anim-line wf-ai-core-ring-anim"
        />
        <circle
          cx="104"
          cy="70"
          r="11"
          stroke="#357f20"
          fill="#357f20"
          pathLength="100"
          className="wf-anim-line wf-ai-core-anim"
        />
        <circle
          cx="104"
          cy="70"
          r="3.5"
          stroke="#357f20"
          fill="#357f20"
          pathLength="100"
          className="wf-anim-line wf-ai-out-l1-anim"
        />
      </g>
      {/* Output LLM Prompt Window */}
      <g className="transition-transform duration-500 ease-out group-hover/wire:-translate-y-1">
        <rect
          x="160"
          y="28"
          width="58"
          height="34"
          rx="6"
          stroke="#357f20"
          fill="#357f20"
          pathLength="100"
          className="wf-anim-line wf-ai-out-box-anim"
        />
        <line x1="170" y1="40" x2="206" y2="40" stroke="#357f20" pathLength="100" className="wf-anim-line wf-ai-out-l1-anim" />
        <line x1="170" y1="49" x2="196" y2="49" stroke="#357f20" pathLength="100" className="wf-anim-line wf-ai-out-l2-anim" />
      </g>
      {/* Output Predictive Analytics Window */}
      <rect x="160" y="74" width="58" height="38" rx="6" pathLength="100" className="wf-anim-line wf-ai-node-anim" />
      <polyline
        points="170,102 182,93 192,97 206,84"
        stroke="#357f20"
        pathLength="100"
        className="wf-anim-line wf-ai-chart-anim"
      />
      <circle cx="206" cy="84" r="2.5" stroke="#357f20" fill="#357f20" pathLength="100" className="wf-anim-line wf-ai-chart-anim" />
    </svg>
  );
}

function DesignArt() {
  return (
    <svg {...wireSvgProps}>
      {/* Artboard Canvas & Top Bar */}
      <rect x="24" y="14" width="192" height="112" rx="8" pathLength="100" className="wf-anim-line wf-des-canvas-anim" />
      <line x1="24" y1="32" x2="216" y2="32" pathLength="100" className="wf-anim-line wf-des-bar-anim" />
      <circle cx="36" cy="23" r="2" pathLength="100" className="wf-anim-line wf-des-bar-anim" />
      <circle cx="44" cy="23" r="2" pathLength="100" className="wf-anim-line wf-des-bar-anim" />
      <circle cx="52" cy="23" r="2" pathLength="100" className="wf-anim-line wf-des-bar-anim" />
      {/* Left Design Token Panel */}
      <rect x="36" y="42" width="46" height="72" rx="5" pathLength="100" className="wf-anim-line wf-des-panel-anim" />
      <circle cx="49" cy="56" r="5" stroke="#357f20" fill="#357f20" pathLength="100" className="wf-anim-line wf-des-swatch-anim" />
      <circle cx="65" cy="56" r="5" pathLength="100" className="wf-anim-line wf-des-panel-anim" />
      <line x1="44" y1="74" x2="74" y2="74" pathLength="100" className="wf-anim-line wf-des-panel-anim" />
      <line x1="44" y1="84" x2="68" y2="84" pathLength="100" className="wf-anim-line wf-des-panel-anim" />
      <line x1="44" y1="94" x2="72" y2="94" pathLength="100" className="wf-anim-line wf-des-panel-anim" />
      {/* Right Component Frame & Bezier Curve */}
      <g className="transition-transform duration-500 ease-out group-hover/wire:-translate-y-1">
        <rect
          x="94"
          y="42"
          width="110"
          height="72"
          rx="6"
          stroke="#357f20"
          fill="#357f20"
          pathLength="100"
          className="wf-anim-line wf-des-frame-anim"
        />
        <path
          d="M108 96 C 128 54, 170 100, 190 58"
          stroke="#357f20"
          pathLength="100"
          className="wf-anim-line wf-des-bezier-anim"
        />
        <line x1="108" y1="96" x2="128" y2="54" strokeDasharray="3 3" pathLength="100" className="wf-anim-line wf-des-handles-anim" />
        <line x1="190" y1="58" x2="170" y2="100" strokeDasharray="3 3" pathLength="100" className="wf-anim-line wf-des-handles-anim" />
        <circle cx="108" cy="96" r="3" stroke="#357f20" fill="#357f20" pathLength="100" className="wf-anim-line wf-des-bezier-anim" />
        <circle cx="190" cy="58" r="3" stroke="#357f20" fill="#357f20" pathLength="100" className="wf-anim-line wf-des-bezier-anim" />
        <rect x="125" y="51" width="6" height="6" rx="1" pathLength="100" className="wf-anim-line wf-des-handles-anim" />
        <rect x="167" y="97" width="6" height="6" rx="1" pathLength="100" className="wf-anim-line wf-des-handles-anim" />
        {/* Floating Pointer Cursor */}
        <path
          d="M164 68l10 4-4.2 1.8-1.8 4.2-4-10Z"
          stroke="#357f20"
          fill="#357f20"
          pathLength="100"
          className="wf-anim-line wf-des-cursor-anim"
        />
      </g>
    </svg>
  );
}

function CloudArt() {
  return (
    <svg {...wireSvgProps}>
      {/* Cloud Canopy */}
      <g className="transition-transform duration-500 ease-out group-hover/wire:-translate-y-1">
        <path
          d="M74 56h90a19 19 0 0 0 2-37.9A27 27 0 0 0 113 21a21 21 0 0 0-39 14 13.5 13.5 0 0 0 0 21Z"
          stroke="#357f20"
          fill="#357f20"
          pathLength="100"
          className="wf-anim-line wf-cld-canopy-anim"
        />
      </g>
      {/* Distribution Bus */}
      <path d="M120 56v22M74 68h92M74 68v14M166 68v14" pathLength="100" className="wf-anim-line wf-cld-bus-anim" />
      {/* Left Server / Database Node */}
      <rect x="42" y="82" width="58" height="44" rx="6" pathLength="100" className="wf-anim-line wf-cld-server-anim" />
      <line x1="52" y1="95" x2="90" y2="95" pathLength="100" className="wf-anim-line wf-cld-line-anim" />
      <line x1="52" y1="106" x2="80" y2="106" pathLength="100" className="wf-anim-line wf-cld-line-anim" />
      <circle cx="86" cy="114" r="2.5" stroke="#357f20" fill="#357f20" pathLength="100" className="wf-anim-line wf-cld-check-anim" />
      {/* Right Server / Infrastructure Node */}
      <rect x="140" y="82" width="58" height="44" rx="6" pathLength="100" className="wf-anim-line wf-cld-server-anim" />
      <line x1="150" y1="95" x2="188" y2="95" pathLength="100" className="wf-anim-line wf-cld-line-anim" />
      <line x1="150" y1="106" x2="178" y2="106" pathLength="100" className="wf-anim-line wf-cld-line-anim" />
      <circle cx="184" cy="114" r="2.5" stroke="#357f20" fill="#357f20" pathLength="100" className="wf-anim-line wf-cld-check-anim" />
      {/* Center CI/CD Verified Badge */}
      <g>
        <rect
          x="107"
          y="78"
          width="26"
          height="26"
          rx="6"
          stroke="#357f20"
          fill="#357f20"
          pathLength="100"
          className="wf-anim-line wf-cld-badge-anim"
        />
        <path d="M114 91l4 4 8-8" stroke="#357f20" pathLength="100" className="wf-anim-line wf-cld-check-anim" />
      </g>
    </svg>
  );
}

function BrandingArt() {
  return (
    <svg {...wireSvgProps}>
      {/* Brand Guidelines Sheet */}
      <rect x="24" y="16" width="116" height="108" rx="7" pathLength="100" className="wf-anim-line wf-brd-sheet-anim" />
      {/* Circular Brand Mark */}
      <circle cx="62" cy="50" r="18" stroke="#357f20" fill="#357f20" pathLength="100" className="wf-anim-line wf-brd-mark-anim" />
      <path d="M54 50l6 6 11-12" stroke="#357f20" pathLength="100" className="wf-anim-line wf-brd-trend-anim" />
      {/* Typography Specimen Lines */}
      <line x1="92" y1="40" x2="126" y2="40" pathLength="100" className="wf-anim-line wf-brd-lines-anim" />
      <line x1="92" y1="50" x2="120" y2="50" pathLength="100" className="wf-anim-line wf-brd-lines-anim" />
      <line x1="92" y1="60" x2="112" y2="60" pathLength="100" className="wf-anim-line wf-brd-lines-anim" />
      {/* Brand Swatch Cards */}
      <rect x="40" y="84" width="24" height="22" rx="4" stroke="#357f20" fill="#357f20" pathLength="100" className="wf-anim-line wf-brd-swatch-anim" />
      <rect x="70" y="84" width="24" height="22" rx="4" pathLength="100" className="wf-anim-line wf-brd-lines-anim" />
      <rect x="100" y="84" width="24" height="22" rx="4" pathLength="100" className="wf-anim-line wf-brd-lines-anim" />
      {/* Floating SEO & Social Presence Card */}
      <g className="transition-transform duration-500 ease-out group-hover/wire:-translate-y-1">
        <rect
          x="152"
          y="30"
          width="64"
          height="78"
          rx="7"
          stroke="#357f20"
          fill="#357f20"
          pathLength="100"
          className="wf-anim-line wf-brd-card-anim"
        />
        <line x1="164" y1="44" x2="196" y2="44" pathLength="100" className="wf-anim-line wf-brd-lines-anim" />
        <polyline
          points="164,88 176,73 188,79 204,56"
          stroke="#357f20"
          pathLength="100"
          className="wf-anim-line wf-brd-trend-anim"
        />
        <circle cx="204" cy="56" r="3" stroke="#357f20" fill="#357f20" pathLength="100" className="wf-anim-line wf-brd-trend-anim" />
      </g>
    </svg>
  );
}

const ART_MAP = {
  "software-web": WebArt,
  mobile: MobileArt,
  "ai-ml": AiArt,
  "ui-ux": DesignArt,
  "cloud-backend": CloudArt,
  "branding-digital": BrandingArt,
  "product-engineering": MvpArt,
};

const services = SERVICES_DATA.map((service) => ({
  ...service,
  description: service.homeDescription,
  Art: ART_MAP[service.id],
}));

const Services = () => {
  const stackRef = useRef(null);
  const cardsRef = useRef([]);
  const stackDataRef = useRef({
    marginY: 20,
    cardTop: 0,
    cardHeight: 0,
    elementHeight: 0,
    windowHeight: 0,
    scrolling: false,
    scrollingFn: null,
  });

  const getIntegerFromProperty = useCallback((value) => {
    const node = document.createElement("div");
    node.setAttribute(
      "style",
      `opacity:0; visibility:hidden; position:absolute; height:${value}`,
    );
    stackRef.current.appendChild(node);
    const intValue = parseInt(
      getComputedStyle(node).getPropertyValue("height"),
    );
    stackRef.current.removeChild(node);
    return intValue;
  }, []);

  const setStackCards = useCallback(() => {
    if (!stackRef.current || !cardsRef.current.length) return;

    const data = stackDataRef.current;

    const marginYValue =
      getComputedStyle(stackRef.current)
        .getPropertyValue("--stack-cards-gap")
        .trim() || "20px";
    data.marginY = getIntegerFromProperty(marginYValue);

    data.elementHeight = stackRef.current.offsetHeight;

    const firstCard = cardsRef.current[0];
    if (firstCard) {
      const cardStyle = getComputedStyle(firstCard);
      data.cardTop = Math.floor(parseFloat(cardStyle.getPropertyValue("top")));
      data.cardHeight = Math.floor(firstCard.offsetHeight);
    }

    data.windowHeight = window.innerHeight;

    if (isNaN(data.marginY)) {
      stackRef.current.style.paddingBottom = "0px";
    } else {
      stackRef.current.style.paddingBottom = `${data.marginY * (cardsRef.current.length - 1)}px`;
    }

    cardsRef.current.forEach((card, index) => {
      if (card) {
        if (isNaN(data.marginY)) {
          card.style.transform = "none";
        } else {
          card.style.transform = `translateY(${data.marginY * index}px)`;
        }
      }
    });
  }, [getIntegerFromProperty]);

  const animateStackCards = useCallback(() => {
    const data = stackDataRef.current;

    if (isNaN(data.marginY) || !stackRef.current) {
      data.scrolling = false;
      return;
    }

    const top = stackRef.current.getBoundingClientRect().top;

    if (
      data.cardTop -
      top +
      data.windowHeight -
      data.elementHeight -
      data.cardHeight +
      data.marginY +
      data.marginY * cardsRef.current.length >
      0
    ) {
      data.scrolling = false;
      return;
    }

    cardsRef.current.forEach((card, index) => {
      if (!card) return;

      const scrolling =
        data.cardTop - top - index * (data.cardHeight + data.marginY);

      if (scrolling > 0) {
        const scaling =
          index === cardsRef.current.length - 1
            ? 1
            : (data.cardHeight - scrolling * 0.05) / data.cardHeight;

        card.style.transform = `translateY(${data.marginY * index}px) scale(${scaling})`;
        card.style.opacity = scaling;
      } else {
        card.style.transform = `translateY(${data.marginY * index}px)`;
        card.style.opacity = 1;
      }
    });

    data.scrolling = false;
  }, []);

  const stackCardsScrolling = useCallback(() => {
    const data = stackDataRef.current;
    if (data.scrolling) return;

    data.scrolling = true;
    window.requestAnimationFrame(animateStackCards);
  }, [animateStackCards]);

  const stackCardsCallback = useCallback(
    (entries) => {
      const data = stackDataRef.current;

      if (entries[0].isIntersecting) {
        if (data.scrollingFn) return;

        data.scrollingFn = stackCardsScrolling;
        window.addEventListener("scroll", data.scrollingFn);
      } else {
        if (!data.scrollingFn) return;

        window.removeEventListener("scroll", data.scrollingFn);
        data.scrollingFn = null;
      }
    },
    [stackCardsScrolling],
  );

  useEffect(() => {
    if (!stackRef.current) return;

    const intersectionObserverSupported =
      "IntersectionObserver" in window &&
      "IntersectionObserverEntry" in window &&
      "intersectionRatio" in window.IntersectionObserverEntry.prototype;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!intersectionObserverSupported || reducedMotion) return;

    cardsRef.current = Array.from(stackRef.current.children);
    setStackCards();

    const observer = new IntersectionObserver(stackCardsCallback, {
      threshold: [0, 1],
    });
    observer.observe(stackRef.current);

    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        setStackCards();
        if (stackDataRef.current.scrollingFn) {
          stackDataRef.current.scrollingFn();
        }
      }, 500);
    };

    let resizeTimeout;
    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      if (stackDataRef.current.scrollingFn) {
        window.removeEventListener("scroll", stackDataRef.current.scrollingFn);
      }
    };
  }, [setStackCards, stackCardsCallback]);

  return (
    <section
      id="services-stack"
      className="section relative py-20 md:py-28 bg-[#fbfcfb]"
      aria-labelledby="services-stack-title"
    >
      {/* Wireframe Dynamic Scoped Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: wireframeStyles + extraWireframeStyles }} />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .stack-cards {
          --stack-cards-gap: 24px;
        }

        .stack-cards__item {
          position: -webkit-sticky;
          position: sticky;
          top: 6.5rem;
          height: auto;
          min-height: 480px;
          transition: transform 0.25s ease-out, opacity 0.25s ease-out;
        }

        @media (min-width: 768px) {
          .stack-cards__item {
            min-height: 440px;
          }
        }
      `,
        }}
      />

      {/* Header Section */}
      <div className="container mx-auto px-4 mb-14 md:mb-18 max-w-3xl text-center">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-3">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#5b636b] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#357f20] ring-4 ring-[#357f20]/15" />
            What we do
          </div>
        </div>
        <h2
          id="services-stack-title"
          className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#15191c]"
        >
          Services we provide
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#5b636b] leading-relaxed max-w-2xl mx-auto">
          Scroll down to explore our seven core technology, design, and product engineering capabilities.
        </p>
      </div>

      {/* Stacking Cards Container */}
      <div className="container mx-auto px-4 max-w-6xl">
        <ul
          ref={stackRef}
          className="stack-cards relative"
          style={{ "--stack-cards-gap": "24px" }}
        >
          {services.map((service, index) => {
            const WireframeArt = service.Art;
            const dark = service.dark;

            return (
              <li
                key={service.id}
                className={`stack-cards__item sticky rounded-2xl overflow-hidden transition-all duration-200 ease-out will-change-transform opacity-100 ${dark
                  ? "border border-white/10 bg-[#0d1012] text-white shadow-2xl"
                  : "border border-black/10 bg-white text-[#15191c] shadow-lg"
                  }`}
                style={{
                  transformOrigin: "center top",
                  marginTop: index > 0 ? "-24px" : "0",
                }}
              >
                <div className="grid md:grid-cols-12 h-full">
                  {/* Left side - Content (7 cols on md) */}
                  <div className="p-8 md:p-10 lg:p-12 md:col-span-7 flex flex-col justify-between">
                    <div className="space-y-6">
                      {/* Top meta: Index & Icon */}
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-xs uppercase tracking-wider font-medium ${dark ? "text-[#b9bfc4]" : "text-[#8a9299]"
                            }`}
                        >
                          {service.index} / {String(services.length).padStart(2, "0")}
                        </span>
                        {/* <div
                          className={`p-2.5 rounded-xl border ${dark
                            ? "bg-white/5 border-white/10 text-[#6cbd4a]"
                            : "bg-[#357f20]/5 border-[#357f20]/15 text-[#357f20]"
                            }`}
                        >
                          {service.icon}
                        </div> */}
                      </div>

                      {/* Title & Subtitle */}
                      <div>
                        <h3
                          className={`text-2xl sm:text-3xl font-semibold tracking-[-0.02em] ${dark ? "text-white" : "text-[#15191c]"
                            }`}
                        >
                          {service.title}
                        </h3>
                        <p
                          className={`mt-1 text-sm font-medium ${dark ? "text-[#6cbd4a]" : "text-[#357f20]"
                            }`}
                        >
                          {service.subtitle}
                        </p>
                      </div>

                      {/* Description */}
                      <p
                        className={`text-[0.975rem] leading-relaxed ${dark ? "text-[#b9bfc4]" : "text-[#5b636b]"
                          }`}
                      >
                        {service.description}
                      </p>

                      {/* Features / Tech Stack */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {service.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className={`text-xs px-3 py-1.5 rounded-full font-medium ${dark
                              ? "bg-white/10 text-white/90 border border-white/10"
                              : "bg-[#357f20]/8 text-[#2c6e1a] border border-[#357f20]/15"
                              }`}
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <div className="pt-6 mt-auto">
                      <Link
                        to={`/services#${service.id}`}
                        className={`group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${dark
                          ? "bg-[#6cbd4a] text-[#0d1012] hover:bg-white hover:shadow-lg"
                          : "bg-[#15191c] text-white hover:bg-[#357f20] hover:shadow-lg"
                          }`}
                      >
                        <span>Explore service</span>
                        <svg
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>

                  {/* Right side - Wireframe Showcase (5 cols on md) */}
                  <div
                    className={`group/wire relative md:col-span-5 flex items-center justify-center p-8 sm:p-10 border-t md:border-t-0 md:border-l overflow-hidden min-h-[260px] md:min-h-full ${dark
                      ? "bg-[#080a0b] border-white/10 text-white/45"
                      : "bg-[#f8faf9] border-black/5 text-[#8a9299]"
                      }`}
                  >
                    {/* Subtle blueprint dot grid */}
                    <div
                      className="absolute inset-0 opacity-[0.04] pointer-events-none"
                      style={{
                        backgroundImage: `radial-gradient(${dark ? "#ffffff" : "#15191c"
                          } 1px, transparent 1px)`,
                        backgroundSize: "16px 16px",
                      }}
                      aria-hidden="true"
                    />

                    {/* Centered Wireframe Illustration */}
                    <div className="relative z-10 w-full max-w-[15rem] sm:max-w-[18rem] md:max-w-[21rem]">
                      {WireframeArt && <WireframeArt />}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Services;
