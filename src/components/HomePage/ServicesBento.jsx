import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../ui/Container";

gsap.registerPlugin(ScrollTrigger);

// Brand green constants for illustrations
const G_LIGHT = "#357f20";
const G_DARK = "#6cbd4a";

export const wireframeStyles = `
/* Wireframe Line Drawing and Sketching Keyframes */
.wf-svg-root {
  overflow: visible;
}

/* Master Timeline: 8.5s total loop */
/* Web: 0% -> 38% */
/* Mobile: 36% -> 75% */
/* Hold complete & floating: 75% -> 88% */
/* Smooth fade-out reset: 88% -> 94% */
/* Clear canvas pause: 94% -> 100% */

@keyframes wfWebFrame {
  0% { stroke-dashoffset: 100; opacity: 0; }
  1.5% { opacity: 1; }
  11%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebNavLine {
  0%, 5% { stroke-dashoffset: 100; opacity: 0; }
  6% { opacity: 1; }
  14%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebDot1 {
  0%, 8% { stroke-dashoffset: 100; opacity: 0; }
  9% { opacity: 1; }
  13%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebDot2 {
  0%, 10% { stroke-dashoffset: 100; opacity: 0; }
  11% { opacity: 1; }
  15%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebDot3 {
  0%, 12% { stroke-dashoffset: 100; opacity: 0; }
  13% { opacity: 1; }
  17%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebSearch {
  0%, 13% { stroke-dashoffset: 100; opacity: 0; }
  14% { opacity: 0.6; }
  21%, 88% { stroke-dashoffset: 0; opacity: 0.6; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebSidebarLine {
  0%, 16% { stroke-dashoffset: 100; opacity: 0; }
  17% { opacity: 0.6; }
  24%, 88% { stroke-dashoffset: 0; opacity: 0.6; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebSideItem1 {
  0%, 18% { stroke-dashoffset: 100; opacity: 0; }
  19% { opacity: 0.55; }
  24%, 88% { stroke-dashoffset: 0; opacity: 0.55; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebSideItem2 {
  0%, 20% { stroke-dashoffset: 100; opacity: 0; }
  21% { opacity: 0.55; }
  26%, 88% { stroke-dashoffset: 0; opacity: 0.55; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebSideItem3 {
  0%, 22% { stroke-dashoffset: 100; opacity: 0; }
  23% { opacity: 0.55; }
  28%, 88% { stroke-dashoffset: 0; opacity: 0.55; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebSideItem4 {
  0%, 24% { stroke-dashoffset: 100; opacity: 0; }
  25% { opacity: 0.55; }
  30%, 88% { stroke-dashoffset: 0; opacity: 0.55; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebHeroBox {
  0%, 21% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  22% { opacity: 1; }
  30% { stroke-dashoffset: 0; fill-opacity: 0; }
  35%, 88% { stroke-dashoffset: 0; fill-opacity: 0.08; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}

@keyframes wfWebHeroLine1 {
  0%, 26% { stroke-dashoffset: 100; opacity: 0; }
  27% { opacity: 1; }
  33%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebHeroLine2 {
  0%, 29% { stroke-dashoffset: 100; opacity: 0; }
  30% { opacity: 1; }
  36%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebCard1 {
  0%, 31% { stroke-dashoffset: 100; opacity: 0; }
  32% { opacity: 1; }
  38%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebCard2 {
  0%, 33% { stroke-dashoffset: 100; opacity: 0; }
  34% { opacity: 1; }
  40%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfWebCard3 {
  0%, 35% { stroke-dashoffset: 100; opacity: 0; }
  36% { opacity: 1; }
  42%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

/* Mobile wireframe keyframes */
@keyframes wfMobBack {
  0% { stroke-dashoffset: 100; opacity: 0; }
  2% { opacity: 0.45; }
  10%, 88% { stroke-dashoffset: 0; opacity: 0.45; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMobFront {
  0%, 4% { stroke-dashoffset: 100; opacity: 0; }
  5% { opacity: 1; }
  15%, 88% { stroke-dashoffset: 0; opacity: 1; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMobSpeaker {
  0%, 10% { stroke-dashoffset: 100; opacity: 0; }
  11% { opacity: 0.8; }
  16%, 88% { stroke-dashoffset: 0; opacity: 0.8; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMobHeroBox {
  0%, 12% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  13% { opacity: 1; }
  21% { stroke-dashoffset: 0; fill-opacity: 0; }
  26%, 88% { stroke-dashoffset: 0; fill-opacity: 0.10; opacity: 1; }
  94%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}

@keyframes wfMobLine1 {
  0%, 18% { stroke-dashoffset: 100; opacity: 0; }
  19% { opacity: 0.6; }
  24%, 88% { stroke-dashoffset: 0; opacity: 0.6; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMobLine2 {
  0%, 20% { stroke-dashoffset: 100; opacity: 0; }
  21% { opacity: 0.6; }
  26%, 88% { stroke-dashoffset: 0; opacity: 0.6; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMobLine3 {
  0%, 22% { stroke-dashoffset: 100; opacity: 0; }
  23% { opacity: 0.6; }
  28%, 88% { stroke-dashoffset: 0; opacity: 0.6; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMobLine4 {
  0%, 24% { stroke-dashoffset: 100; opacity: 0; }
  25% { opacity: 0.6; }
  30%, 88% { stroke-dashoffset: 0; opacity: 0.6; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

/* Floating Notification Badge timeline (entire group) */
@keyframes wfBadgeGroupTimeline {
  0%, 25% {
    opacity: 0;
    transform: translateY(3px);
    pointer-events: none;
  }
  28% {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }
  70% {
    transform: translateY(0);
  }
  78% {
    transform: translateY(-3.5px);
  }
  88% {
    opacity: 1;
    transform: translateY(0);
  }
  94%, 100% {
    opacity: 0;
    transform: translateY(3px);
  }
}

@keyframes wfMobBadgeBox {
  0%, 25% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  26% { opacity: 1; }
  33% { stroke-dashoffset: 0; fill-opacity: 0; }
  36%, 88% { stroke-dashoffset: 0; fill-opacity: 0.95; opacity: 1; }
  94%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}

/* Green dot line-drawing and subtle glow animation */
@keyframes wfMobBadgeDot {
  0%, 28% {
    stroke-dashoffset: 100;
    fill-opacity: 0;
    opacity: 0;
    transform: scale(0.6);
  }
  29% {
    opacity: 1;
  }
  34% {
    stroke-dashoffset: 0;
    fill-opacity: 0.18;
    transform: scale(1);
    opacity: 1;
  }
  39%, 88% {
    stroke-dashoffset: 0;
    fill-opacity: 0.25;
    opacity: 1;
  }
  94%, 100% {
    stroke-dashoffset: 100;
    fill-opacity: 0;
    opacity: 0;
    transform: scale(0.6);
  }
}

@keyframes wfMobBadgeLine1 {
  0%, 31% { stroke-dashoffset: 100; opacity: 0; }
  32% { opacity: 0.6; }
  37%, 88% { stroke-dashoffset: 0; opacity: 0.6; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMobBadgeLine2 {
  0%, 33% { stroke-dashoffset: 100; opacity: 0; }
  34% { opacity: 0.6; }
  39%, 88% { stroke-dashoffset: 0; opacity: 0.6; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMobFab {
  0%, 29% {
    stroke-dashoffset: 100;
    fill-opacity: 0;
    opacity: 0;
    transform: scale(1);
  }
  30% {
    opacity: 1;
  }
  37% {
    stroke-dashoffset: 0;
    fill-opacity: 0;
    transform: scale(1);
  }
  41% {
    stroke-dashoffset: 0;
    fill-opacity: 0.16;
    opacity: 1;
    transform: scale(1);
  }
  72% {
    transform: scale(1);
  }
  78% {
    transform: scale(1.08);
  }
  84% {
    transform: scale(1);
  }
  88% {
    stroke-dashoffset: 0;
    fill-opacity: 0.16;
    opacity: 1;
  }
  94%, 100% {
    stroke-dashoffset: 100;
    fill-opacity: 0;
    opacity: 0;
    transform: scale(1);
  }
}

/* ================= Card 03: IoT Art ================= */
@keyframes wfIotBox {
  0% { stroke-dashoffset: 100; opacity: 0; }
  2% { opacity: 1; }
  12%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfIotNodeDot {
  0%, 3% { stroke-dashoffset: 100; opacity: 0; }
  5% { opacity: 1; }
  13%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfIotLine {
  0%, 7% { stroke-dashoffset: 100; opacity: 0; }
  9% { opacity: 0.55; }
  18%, 88% { stroke-dashoffset: 0; opacity: 0.55; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfIotOuterRing {
  0%, 13% { stroke-dashoffset: 100; opacity: 0; transform: scale(0.92); }
  15% { opacity: 0.25; }
  22% { stroke-dashoffset: 0; opacity: 0.25; transform: scale(1); }
  75% { transform: scale(1); opacity: 0.25; }
  81% { transform: scale(1.08); opacity: 0.35; }
  86% { transform: scale(1); opacity: 0.25; }
  88% { opacity: 0.25; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; transform: scale(0.92); }
}

@keyframes wfIotHub {
  0%, 15% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  16% { opacity: 1; }
  23% { stroke-dashoffset: 0; fill-opacity: 0; }
  26%, 88% { stroke-dashoffset: 0; fill-opacity: 0.12; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}

@keyframes wfIotWave1 {
  0%, 18% { stroke-dashoffset: 100; opacity: 0; }
  19% { opacity: 1; }
  24%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfIotWave2 {
  0%, 21% { stroke-dashoffset: 100; opacity: 0; }
  22% { opacity: 1; }
  27%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfIotDot {
  0%, 23% { stroke-dashoffset: 100; opacity: 0; }
  24% { opacity: 1; }
  28%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

/* ================= Card 04: Embedded Art ================= */
@keyframes wfEmbTrace {
  0%, 25% { stroke-dashoffset: 100; opacity: 0; }
  26% { opacity: 0.5; }
  35%, 88% { stroke-dashoffset: 0; opacity: 0.5; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfEmbPad {
  0%, 27% { stroke-dashoffset: 100; opacity: 0; }
  28% { opacity: 1; }
  36%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfEmbPin {
  0%, 32% { stroke-dashoffset: 100; opacity: 0; }
  33% { opacity: 0.7; }
  42%, 88% { stroke-dashoffset: 0; opacity: 0.7; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfEmbBody {
  0%, 36% { stroke-dashoffset: 100; opacity: 0; }
  37% { opacity: 1; }
  46%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfEmbIndexDot {
  0%, 41% { stroke-dashoffset: 100; opacity: 0; }
  42% { opacity: 1; }
  46%, 88% { stroke-dashoffset: 0; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfEmbCore {
  0%, 43% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
  44% { opacity: 1; }
  51% { stroke-dashoffset: 0; fill-opacity: 0; }
  54%, 88% { stroke-dashoffset: 0; fill-opacity: 0.14; opacity: 1; }
  93%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; }
}

/* ================= Card 05: MVP Art (Dark Card) ================= */
@keyframes wfMvpAxis {
  0% { stroke-dashoffset: 100; opacity: 0; }
  2% { opacity: 0.4; }
  10%, 88% { stroke-dashoffset: 0; opacity: 0.4; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMvpCurve {
  0%, 4% { stroke-dashoffset: 100; opacity: 0; }
  6% { opacity: 0.65; }
  24%, 88% { stroke-dashoffset: 0; opacity: 0.65; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMvpIdeaNode {
  0%, 8% { stroke-dashoffset: 100; opacity: 0; }
  10% { opacity: 1; }
  16%, 88% { stroke-dashoffset: 0; opacity: 1; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMvpProtoNode {
  0%, 14% { stroke-dashoffset: 100; opacity: 0; }
  16% { opacity: 1; }
  22%, 88% { stroke-dashoffset: 0; opacity: 1; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; }
}

@keyframes wfMvpTargetRing {
  0%, 20% { stroke-dashoffset: 100; opacity: 0; transform: scale(0.85); }
  22% { opacity: 0.35; }
  30% { stroke-dashoffset: 0; opacity: 0.35; transform: scale(1); }
  70% { transform: scale(1); opacity: 0.35; }
  77% { transform: scale(1.15); opacity: 0.55; }
  84% { transform: scale(1); opacity: 0.35; }
  88% { opacity: 0.35; }
  94%, 100% { stroke-dashoffset: 100; opacity: 0; transform: scale(0.85); }
}

@keyframes wfMvpTargetCore {
  0%, 22% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; transform: scale(0.5); }
  24% { opacity: 1; }
  31%, 88% { stroke-dashoffset: 0; fill-opacity: 1; opacity: 1; transform: scale(1); }
  94%, 100% { stroke-dashoffset: 100; fill-opacity: 0; opacity: 0; transform: scale(0.5); }
}

@keyframes wfMvpIdeaText {
  0%, 8% { opacity: 0; transform: translateY(2px); }
  16%, 88% { opacity: 0.7; transform: translateY(0); }
  94%, 100% { opacity: 0; transform: translateY(2px); }
}

@keyframes wfMvpProtoText {
  0%, 14% { opacity: 0; transform: translateY(2px); }
  22%, 88% { opacity: 0.7; transform: translateY(0); }
  94%, 100% { opacity: 0; transform: translateY(2px); }
}

@keyframes wfMvpLabelText {
  0%, 24% { opacity: 0; transform: translateY(2px); }
  32%, 88% { opacity: 1; transform: translateY(0); }
  94%, 100% { opacity: 0; transform: translateY(2px); }
}

/* Base class: All animated strokes start strictly invisible */
.wf-anim-line {
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  opacity: 0;
  animation-duration: 8.5s;
  animation-timing-function: cubic-bezier(0.35, 0, 0.25, 1);
  animation-iteration-count: infinite;
  animation-fill-mode: both;
}

.wf-anim-text {
  opacity: 0;
  animation-duration: 8.5s;
  animation-timing-function: cubic-bezier(0.35, 0, 0.25, 1);
  animation-iteration-count: infinite;
  animation-fill-mode: both;
}

.wf-web-frame-anim { animation-name: wfWebFrame; }
.wf-web-nav-anim { animation-name: wfWebNavLine; }
.wf-web-dot-1-anim { animation-name: wfWebDot1; }
.wf-web-dot-2-anim { animation-name: wfWebDot2; }
.wf-web-dot-3-anim { animation-name: wfWebDot3; }
.wf-web-search-anim { animation-name: wfWebSearch; }
.wf-web-sidebar-anim { animation-name: wfWebSidebarLine; }
.wf-web-side-1-anim { animation-name: wfWebSideItem1; }
.wf-web-side-2-anim { animation-name: wfWebSideItem2; }
.wf-web-side-3-anim { animation-name: wfWebSideItem3; }
.wf-web-side-4-anim { animation-name: wfWebSideItem4; }
.wf-web-hero-box-anim { animation-name: wfWebHeroBox; fill-opacity: 0; }
.wf-web-hero-l1-anim { animation-name: wfWebHeroLine1; }
.wf-web-hero-l2-anim { animation-name: wfWebHeroLine2; }
.wf-web-card-1-anim { animation-name: wfWebCard1; }
.wf-web-card-2-anim { animation-name: wfWebCard2; }
.wf-web-card-3-anim { animation-name: wfWebCard3; }

.wf-mob-back-anim { animation-name: wfMobBack; }
.wf-mob-front-anim { animation-name: wfMobFront; }
.wf-mob-speaker-anim { animation-name: wfMobSpeaker; }
.wf-mob-hero-box-anim { animation-name: wfMobHeroBox; fill-opacity: 0; }
.wf-mob-line-1-anim { animation-name: wfMobLine1; }
.wf-mob-line-2-anim { animation-name: wfMobLine2; }
.wf-mob-line-3-anim { animation-name: wfMobLine3; }
.wf-mob-line-4-anim { animation-name: wfMobLine4; }

.wf-mob-badge-group {
  opacity: 0;
  animation: wfBadgeGroupTimeline 8.5s ease-in-out infinite both;
  transform-origin: 193px 51px;
}

.wf-mob-badge-box-anim {
  animation-name: wfMobBadgeBox;
  fill-opacity: 0;
}

.wf-mob-badge-dot-anim {
  animation-name: wfMobBadgeDot;
  fill-opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  filter: drop-shadow(0 0 3px rgba(53, 127, 32, 0.5));
}

.wf-mob-badge-l1-anim { animation-name: wfMobBadgeLine1; }
.wf-mob-badge-l2-anim { animation-name: wfMobBadgeLine2; }

.wf-mob-fab-anim {
  animation-name: wfMobFab;
  fill-opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  filter: drop-shadow(0 0 4px rgba(53, 127, 32, 0.35));
}

/* IoT Art Classes */
.wf-iot-box-anim { animation-name: wfIotBox; }
.wf-iot-dot-node-anim { animation-name: wfIotNodeDot; }
.wf-iot-line-anim { animation-name: wfIotLine; }
.wf-iot-outer-ring-anim { animation-name: wfIotOuterRing; transform-box: fill-box; transform-origin: center; }
.wf-iot-hub-anim { animation-name: wfIotHub; fill-opacity: 0; }
.wf-iot-wave1-anim { animation-name: wfIotWave1; }
.wf-iot-wave2-anim { animation-name: wfIotWave2; }
.wf-iot-dot-anim { animation-name: wfIotDot; }

/* Embedded Art Classes */
.wf-emb-trace-anim { animation-name: wfEmbTrace; }
.wf-emb-pad-anim { animation-name: wfEmbPad; }
.wf-emb-pin-anim { animation-name: wfEmbPin; }
.wf-emb-body-anim { animation-name: wfEmbBody; }
.wf-emb-dot-anim { animation-name: wfEmbIndexDot; }
.wf-emb-core-anim { animation-name: wfEmbCore; fill-opacity: 0; filter: drop-shadow(0 0 4px rgba(53, 127, 32, 0.4)); }

/* MVP Art Classes */
.wf-mvp-axis-anim { animation-name: wfMvpAxis; }
.wf-mvp-curve-anim { animation-name: wfMvpCurve; }
.wf-mvp-idea-node-anim { animation-name: wfMvpIdeaNode; }
.wf-mvp-proto-node-anim { animation-name: wfMvpProtoNode; }
.wf-mvp-target-ring-anim { animation-name: wfMvpTargetRing; transform-box: fill-box; transform-origin: center; }
.wf-mvp-target-core-anim { animation-name: wfMvpTargetCore; fill-opacity: 0; transform-box: fill-box; transform-origin: center; filter: drop-shadow(0 0 8px rgba(108, 189, 74, 0.75)); }
.wf-mvp-idea-text-anim { animation-name: wfMvpIdeaText; }
.wf-mvp-proto-text-anim { animation-name: wfMvpProtoText; }
.wf-mvp-label-anim { animation-name: wfMvpLabelText; }

/* Reduced motion accessibility */
@media (prefers-reduced-motion: reduce) {
  .wf-anim-line, .wf-anim-text, .wf-mob-badge-group {
    animation: none !important;
    stroke-dashoffset: 0 !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .wf-web-hero-box-anim { fill-opacity: 0.08 !important; }
  .wf-mob-hero-box-anim { fill-opacity: 0.10 !important; }
  .wf-mob-badge-box-anim { fill-opacity: 0.95 !important; }
  .wf-mob-badge-dot-anim { fill-opacity: 0.25 !important; }
  .wf-mob-fab-anim { fill-opacity: 0.16 !important; }
  .wf-iot-hub-anim { fill-opacity: 0.12 !important; }
  .wf-emb-core-anim { fill-opacity: 0.14 !important; }
  .wf-mvp-target-core-anim { fill-opacity: 1 !important; }
  .wf-mvp-idea-text-anim, .wf-mvp-proto-text-anim { opacity: 0.7 !important; }
  .wf-mvp-label-anim { opacity: 1 !important; }
}
`;

const baseSvg = {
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

export function WebArt() {
  return (
    <svg {...baseSvg}>
      {/* Outer Browser Window Frame */}
      <rect
        x="16"
        y="12"
        width="208"
        height="118"
        rx="9"
        pathLength="100"
        className="wf-anim-line wf-web-frame-anim"
      />
      {/* Top Navigation Divider Line */}
      <line
        x1="16"
        y1="30"
        x2="224"
        y2="30"
        pathLength="100"
        className="wf-anim-line wf-web-nav-anim"
      />
      {/* 3 Top Window Control Dots */}
      <circle
        cx="28"
        cy="21"
        r="2.2"
        pathLength="100"
        className="wf-anim-line wf-web-dot-1-anim"
      />
      <circle
        cx="36"
        cy="21"
        r="2.2"
        pathLength="100"
        className="wf-anim-line wf-web-dot-2-anim"
      />
      <circle
        cx="44"
        cy="21"
        r="2.2"
        pathLength="100"
        className="wf-anim-line wf-web-dot-3-anim"
      />
      {/* Address / Search Bar */}
      <rect
        x="86"
        y="17"
        width="68"
        height="8"
        rx="4"
        pathLength="100"
        className="wf-anim-line wf-web-search-anim"
      />
      {/* Sidebar Vertical Divider */}
      <line
        x1="76"
        y1="30"
        x2="76"
        y2="130"
        pathLength="100"
        className="wf-anim-line wf-web-sidebar-anim"
      />
      {/* Sidebar Menu Item Lines */}
      <line
        x1="30"
        y1="44"
        x2="64"
        y2="44"
        pathLength="100"
        className="wf-anim-line wf-web-side-1-anim"
      />
      <line
        x1="30"
        y1="54"
        x2="56"
        y2="54"
        pathLength="100"
        className="wf-anim-line wf-web-side-2-anim"
      />
      <line
        x1="30"
        y1="64"
        x2="60"
        y2="64"
        pathLength="100"
        className="wf-anim-line wf-web-side-3-anim"
      />
      <line
        x1="30"
        y1="74"
        x2="52"
        y2="74"
        pathLength="100"
        className="wf-anim-line wf-web-side-4-anim"
      />
      {/* Main Area: Green Hero Card with Green Text Lines */}
      <g className="wf-floating-web-hero transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
        <rect
          x="90"
          y="42"
          width="120"
          height="38"
          rx="5"
          stroke={G_LIGHT}
          fill={G_LIGHT}
          pathLength="100"
          className="wf-anim-line wf-web-hero-box-anim"
        />
        <line
          x1="100"
          y1="55"
          x2="152"
          y2="55"
          stroke={G_LIGHT}
          pathLength="100"
          className="wf-anim-line wf-web-hero-l1-anim"
        />
        <line
          x1="100"
          y1="65"
          x2="134"
          y2="65"
          stroke={G_LIGHT}
          pathLength="100"
          className="wf-anim-line wf-web-hero-l2-anim"
        />
      </g>
      {/* Bottom Content Blocks */}
      <rect
        x="90"
        y="90"
        width="36"
        height="28"
        rx="4"
        pathLength="100"
        className="wf-anim-line wf-web-card-1-anim"
      />
      <rect
        x="132"
        y="90"
        width="36"
        height="28"
        rx="4"
        pathLength="100"
        className="wf-anim-line wf-web-card-2-anim"
      />
      <rect
        x="174"
        y="90"
        width="36"
        height="28"
        rx="4"
        pathLength="100"
        className="wf-anim-line wf-web-card-3-anim"
      />
    </svg>
  );
}

export function MobileArt() {
  return (
    <svg {...baseSvg}>
      {/* Background Tilted Phone Wireframe */}
      <rect
        x="62"
        y="10"
        width="62"
        height="122"
        rx="12"
        transform="rotate(-8 93 71)"
        pathLength="100"
        className="wf-anim-line wf-mob-back-anim"
      />
      {/* Main Front Phone Frame */}
      <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <rect
          x="104"
          y="6"
          width="66"
          height="128"
          rx="13"
          fill="#ffffff"
          fillOpacity="0.001"
          pathLength="100"
          className="wf-anim-line wf-mob-front-anim"
        />
        {/* Top Speaker Notch */}
        <line
          x1="128"
          y1="13"
          x2="146"
          y2="13"
          pathLength="100"
          className="wf-anim-line wf-mob-speaker-anim"
        />
        {/* Green Hero Card */}
        <rect
          x="114"
          y="26"
          width="46"
          height="26"
          rx="5"
          stroke={G_LIGHT}
          fill={G_LIGHT}
          pathLength="100"
          className="wf-anim-line wf-mob-hero-box-anim"
        />
        {/* Content Placeholder Lines */}
        <line
          x1="114"
          y1="62"
          x2="160"
          y2="62"
          pathLength="100"
          className="wf-anim-line wf-mob-line-1-anim"
        />
        <line
          x1="114"
          y1="72"
          x2="146"
          y2="72"
          pathLength="100"
          className="wf-anim-line wf-mob-line-2-anim"
        />
        <line
          x1="114"
          y1="86"
          x2="160"
          y2="86"
          pathLength="100"
          className="wf-anim-line wf-mob-line-3-anim"
        />
        <line
          x1="114"
          y1="96"
          x2="142"
          y2="96"
          pathLength="100"
          className="wf-anim-line wf-mob-line-4-anim"
        />
        {/* Bottom Green Action Button (FAB) */}
        <circle
          cx="152"
          cy="118"
          r="7"
          stroke={G_LIGHT}
          fill={G_LIGHT}
          pathLength="100"
          className="wf-anim-line wf-mob-fab-anim"
        />
      </g>
      {/* Floating Notification Badge on the Right */}
      <g className="wf-mob-badge-group transition-transform duration-500 ease-out group-hover:-translate-y-2">
        <rect
          x="166"
          y="40"
          width="54"
          height="22"
          rx="6"
          fill="#ffffff"
          style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.06))" }}
          pathLength="100"
          className="wf-anim-line wf-mob-badge-box-anim"
        />
        <circle
          cx="176"
          cy="51"
          r="3.5"
          stroke={G_LIGHT}
          fill={G_LIGHT}
          pathLength="100"
          className="wf-anim-line wf-mob-badge-dot-anim"
        />
        <line
          x1="184"
          y1="48"
          x2="210"
          y2="48"
          pathLength="100"
          className="wf-anim-line wf-mob-badge-l1-anim"
        />
        <line
          x1="184"
          y1="54"
          x2="200"
          y2="54"
          pathLength="100"
          className="wf-anim-line wf-mob-badge-l2-anim"
        />
      </g>
    </svg>
  );
}

export function IoTArt() {
  const nodes = [
    [40, 34],
    [200, 30],
    [36, 108],
    [204, 106],
    [120, 128],
  ];
  return (
    <svg {...baseSvg}>
      {/* Dashed Connector Lines */}
      {nodes.map(([x, y]) => (
        <path
          key={`l${x}`}
          d={`M120 70L${x} ${y}`}
          strokeDasharray="3 4"
          pathLength="100"
          className="wf-anim-line wf-iot-line-anim"
        />
      ))}
      {/* 5 Satellite Nodes */}
      {nodes.map(([x, y]) => (
        <g key={`n${x}`}>
          <rect
            x={x - 9}
            y={y - 9}
            width="18"
            height="18"
            rx="5"
            fill="#ffffff"
            fillOpacity="0.001"
            pathLength="100"
            className="wf-anim-line wf-iot-box-anim"
          />
          <circle
            cx={x}
            cy={y}
            r="2"
            fill="currentColor"
            stroke="currentColor"
            pathLength="100"
            className="wf-anim-line wf-iot-dot-node-anim"
          />
        </g>
      ))}
      {/* Outer Pulse Ring */}
      <circle
        cx="120"
        cy="70"
        r="30"
        pathLength="100"
        className="wf-anim-line wf-iot-outer-ring-anim origin-center transition-transform duration-700 group-hover:scale-110"
        style={{ transformBox: "fill-box" }}
      />
      {/* Central Hub Green Circle */}
      <circle
        cx="120"
        cy="70"
        r="17"
        stroke={G_LIGHT}
        fill={G_LIGHT}
        pathLength="100"
        className="wf-anim-line wf-iot-hub-anim"
      />
      {/* WiFi Arcs */}
      <path
        d="M113 70a7 7 0 0 1 14 0"
        stroke={G_LIGHT}
        pathLength="100"
        className="wf-anim-line wf-iot-wave1-anim"
      />
      <path
        d="M109 66a12 12 0 0 1 22 0"
        stroke={G_LIGHT}
        pathLength="100"
        className="wf-anim-line wf-iot-wave2-anim"
      />
      {/* Center Green Dot */}
      <circle
        cx="120"
        cy="72"
        r="2"
        fill={G_LIGHT}
        stroke={G_LIGHT}
        pathLength="100"
        className="wf-anim-line wf-iot-dot-anim"
      />
    </svg>
  );
}

export function EmbeddedArt() {
  const pins = [52, 64, 76, 88];
  return (
    <svg {...baseSvg}>
      {/* Traces */}
      <path
        d="M20 70h60M160 70h60M120 10v30M120 100v30"
        pathLength="100"
        className="wf-anim-line wf-emb-trace-anim"
      />
      <path
        d="M20 40h30l18 18M220 100h-30l-18-18"
        pathLength="100"
        className="wf-anim-line wf-emb-trace-anim"
      />
      {/* Terminal Connection Dots */}
      <circle cx="20" cy="70" r="2.5" pathLength="100" className="wf-anim-line wf-emb-pad-anim" />
      <circle cx="220" cy="70" r="2.5" pathLength="100" className="wf-anim-line wf-emb-pad-anim" />
      <circle cx="20" cy="40" r="2.5" pathLength="100" className="wf-anim-line wf-emb-pad-anim" />
      <circle cx="220" cy="100" r="2.5" pathLength="100" className="wf-anim-line wf-emb-pad-anim" />
      {/* IC Pins */}
      {pins.map((p) => (
        <g key={p}>
          <path
            d={`M${p + 38} 34v6M${p + 38} 100v6M84 ${p - 6}h6M150 ${p - 6}h6`}
            pathLength="100"
            className="wf-anim-line wf-emb-pin-anim"
          />
        </g>
      ))}
      {/* Microcontroller Body */}
      <rect
        x="90"
        y="40"
        width="60"
        height="60"
        rx="7"
        pathLength="100"
        className="wf-anim-line wf-emb-body-anim"
      />
      {/* Inner Green Silicon Core */}
      <rect
        x="106"
        y="56"
        width="28"
        height="28"
        rx="4"
        stroke={G_LIGHT}
        fill={G_LIGHT}
        pathLength="100"
        className="wf-anim-line wf-emb-core-anim transition-all duration-500 group-hover:fill-opacity-30"
      />
      {/* Pin 1 Index Marker */}
      <circle
        cx="98"
        cy="48"
        r="1.6"
        fill="currentColor"
        stroke="currentColor"
        pathLength="100"
        className="wf-anim-line wf-emb-dot-anim"
      />
    </svg>
  );
}

export function MvpArt() {
  return (
    <svg {...baseSvg}>
      {/* Coordinate Axes */}
      <path
        d="M18 118h204"
        pathLength="100"
        className="wf-anim-line wf-mvp-axis-anim"
      />
      <path
        d="M18 118V20"
        pathLength="100"
        className="wf-anim-line wf-mvp-axis-anim"
      />
      {/* Trajectory Growth Curve */}
      <path
        d="M30 106 C 70 104 80 86 108 82 S 150 70 168 50 S 200 26 214 22"
        strokeDasharray="4 5"
        pathLength="100"
        className="wf-anim-line wf-mvp-curve-anim"
      />
      {/* Milestone 1: IDEA Node */}
      <circle
        cx="44"
        cy="104"
        r="5"
        pathLength="100"
        className="wf-anim-line wf-mvp-idea-node-anim"
      />
      {/* Milestone 2: PROTOTYPE Node */}
      <circle
        cx="108"
        cy="82"
        r="5"
        pathLength="100"
        className="wf-anim-line wf-mvp-proto-node-anim"
      />
      {/* Milestone 3: MVP Green Target */}
      <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <circle
          cx="206"
          cy="26"
          r="13"
          stroke={G_DARK}
          pathLength="100"
          className="wf-anim-line wf-mvp-target-ring-anim"
        />
        <circle
          cx="206"
          cy="26"
          r="6"
          fill={G_DARK}
          stroke={G_DARK}
          pathLength="100"
          className="wf-anim-line wf-mvp-target-core-anim"
        />
      </g>
      {/* Milestone Text Labels */}
      <text
        x="30"
        y="132"
        fill="currentColor"
        stroke="none"
        fontSize="8.5"
        fontFamily="ui-monospace, monospace"
        className="wf-anim-text wf-mvp-idea-text-anim"
      >
        IDEA
      </text>
      <text
        x="92"
        y="100"
        fill="currentColor"
        stroke="none"
        fontSize="8.5"
        fontFamily="ui-monospace, monospace"
        className="wf-anim-text wf-mvp-proto-text-anim"
      >
        PROTOTYPE
      </text>
      <text
        x="174"
        y="56"
        fill={G_DARK}
        stroke="none"
        fontSize="8.5"
        fontFamily="ui-monospace, monospace"
        fontWeight="600"
        className="wf-anim-text wf-mvp-label-anim"
      >
        MVP
      </text>
    </svg>
  );
}

const SERVICE_ART_MAP = {
  web: WebArt,
  mobile: MobileArt,
  iot: IoTArt,
  embedded: EmbeddedArt,
  mvp: MvpArt,
};

const CORE_SERVICES = [
  {
    id: "web",
    index: "01",
    title: "Web Application Development",
    summary:
      "Fast, secure web platforms — from customer-facing products and SaaS to internal tools and dashboards.",
  },
  {
    id: "mobile",
    index: "02",
    title: "Mobile Application Development",
    summary:
      "iOS and Android apps that feel native, perform smoothly and connect cleanly to your back-end.",
  },
  {
    id: "iot",
    index: "03",
    title: "IoT Product Design & Prototyping",
    summary:
      "Connected devices from concept to working prototype — hardware, connectivity, cloud and app designed as one system.",
  },
  {
    id: "embedded",
    index: "04",
    title: "Embedded Systems Development",
    summary:
      "Reliable firmware and low-level software for microcontroller-based products, built for real-world constraints.",
  },
  {
    id: "mvp",
    index: "05",
    title: "MVP Development",
    summary:
      "Turn your idea into a focused, market-ready first version — built lean to validate fast and ready to evolve.",
  },
];

const SUPPORTING_SERVICES = [
  { id: "design", short: "UI/UX & Brand Design" },
  { id: "ai", short: "AI Tools & Integrations" },
];

const LAYOUT = {
  web: "lg:col-span-7",
  mobile: "lg:col-span-5",
  iot: "lg:col-span-4",
  embedded: "lg:col-span-4",
  mvp: "md:col-span-2 lg:col-span-4",
};

// Dual-arrow sliding animation helper
function Arrow({ up = false }) {
  const d = up ? "M4.5 11.5 11.5 4.5M5.5 4.5h6v6" : "M2.5 8h11M9 3.5 13.5 8 9 12.5";
  return (
    <span className="relative inline-flex w-4 h-4 overflow-hidden shrink-0" aria-hidden="true">
      <svg
        className="absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[130%]"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={d} />
      </svg>
      <svg
        className="absolute inset-0 -translate-x-[130%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={d} />
      </svg>
    </span>
  );
}

function ServiceCard({ service, cardRef }) {
  const Art = SERVICE_ART_MAP[service.id];
  const dark = service.id === "mvp";
  const wide = service.id === "web";

  return (
    <div ref={cardRef} className={LAYOUT[service.id]}>
      <Link
        to={`/services#${service.id}`}
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
          dark
            ? "border border-white/10 bg-[#0d1012] text-white shadow-lg"
            : "border border-black/10 bg-white text-[#15191c] shadow-xs hover:border-black/20"
        }`}
      >
        {/* Subtle hover glow on light cards */}
        {!dark && (
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(120% 80% at 100% 0%, rgba(53, 127, 32, 0.08), transparent 60%)",
            }}
            aria-hidden="true"
          />
        )}

        {/* Top Header: Index + Action Button */}
        <div className="relative z-10 flex items-center justify-between">
          <span
            className={`font-mono text-xs uppercase tracking-wider font-medium ${
              dark ? "text-[#b9bfc4]" : "text-[#8a9299]"
            }`}
          >
            {service.index}
          </span>
          <span
            className={`grid h-10 w-10 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-300 group-hover:-rotate-45 ${
              dark
                ? "border-white/20 text-white group-hover:border-[#6cbd4a] group-hover:bg-[#6cbd4a] group-hover:text-[#0d1012]"
                : "border-black/15 text-[#343a40] group-hover:border-[#15191c] group-hover:bg-[#15191c] group-hover:text-white"
            }`}
            aria-hidden="true"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>

        {/* Center Art Illustration */}
        <div
          className={`relative z-10 mx-auto my-6 w-full sm:my-8 ${
            wide ? "max-w-[15rem] sm:max-w-[22rem]" : "max-w-[13rem] sm:max-w-[17rem]"
          } ${dark ? "text-white/45" : "text-[#8a9299]"}`}
        >
          {Art && <Art />}
        </div>

        {/* Bottom Content */}
        <div className="relative z-10 mt-auto">
          <h3
            className={`text-xl sm:text-2xl font-semibold tracking-[-0.02em] ${
              dark ? "text-white" : "text-[#15191c]"
            }`}
          >
            {service.title}
          </h3>
          <p
            className={`mt-3 text-[0.975rem] leading-relaxed ${
              dark ? "text-[#b9bfc4]" : "text-[#5b636b]"
            }`}
          >
            {service.summary}
          </p>
          <span
            className={`mt-5 inline-flex items-center gap-2 text-[0.925rem] font-medium transition-colors ${
              dark ? "text-[#6cbd4a] group-hover:text-[#8ba888]" : "text-[#15191c] group-hover:text-[#2c6e1a]"
            }`}
          >
            Learn more <Arrow />
          </span>
        </div>
      </Link>
    </div>
  );
}

export default function ServicesBento() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Staggered cards reveal
      const validCards = cardsRef.current.filter(Boolean);
      if (validCards.length > 0) {
        gsap.fromTo(
          validCards,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Footer banner reveal
      if (footerRef.current) {
        gsap.fromTo(
          footerRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-20 md:py-28"
      aria-labelledby="services-title"
    >
      {/* Dynamic Scoped Wireframe Styles */}
      <style dangerouslySetInnerHTML={{ __html: wireframeStyles }} />

      <Container size="xl">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#5b636b] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#357f20] ring-4 ring-[#357f20]/15" />
              What we do
            </div>
            <span className="inline-flex items-center rounded-full bg-[#357f20]/10 px-2.5 py-0.5 text-[0.7rem] font-mono font-medium text-[#357f20] border border-[#357f20]/20">
              Variant 1 · Bento Grid
            </span>
          </div>
          <h2
            id="services-title"
            className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#15191c]"
          >
            From circuit board to cloud,{" "}
            <span className="text-[#8a9299]">engineered end to end.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#5b636b] leading-relaxed max-w-2xl">
            Five core disciplines, one team. We cover every layer of a modern product, so nothing
            gets lost between hardware, software and design.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-12 sm:mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {CORE_SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              cardRef={(el) => (cardsRef.current[index] = el)}
            />
          ))}
        </div>

        {/* Supporting Services Strip */}
        <div
          ref={footerRef}
          className="mt-5 flex flex-col gap-4 rounded-2xl border border-dashed border-black/15 bg-white/60 px-6 py-5 sm:flex-row sm:items-center sm:justify-between shadow-2xs"
        >
          <p className="text-[0.95rem] text-[#5b636b]">
            <span className="font-semibold text-[#15191c]">Also on the team:</span>{" "}
            {SUPPORTING_SERVICES.map((s, i) => (
              <span key={s.id}>
                <Link
                  to={`/services#${s.id}`}
                  className="font-medium text-[#343a40] hover:text-[#15191c] hover:underline underline-offset-4 transition-colors"
                >
                  {s.short}
                </Link>
                {i < SUPPORTING_SERVICES.length - 1 && " and "}
              </span>
            ))}
            .
          </p>
          <Link
            to="/services"
            className="group inline-flex shrink-0 items-center gap-2 text-[0.95rem] font-medium text-[#15191c] hover:text-[#2c6e1a] transition-colors"
          >
            <span>All services</span>
            <Arrow />
          </Link>
        </div>
      </Container>
    </section>
  );
}
