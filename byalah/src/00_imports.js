// byalah — static HTML port. Library imports resolved at runtime via the import map
// declared in index.html (React, ReactDOM, motion/react, dotlottie). These are the same
// libraries the original Odoo webapp used (custom_imports + cdn_dependencies).
import React from "react";
import * as ReactDOM from "react-dom/client";
import {
  motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring,
  useMotionValueEvent, useTime, useReducedMotion, animate as motionAnimate,
  LayoutGroup, useDragControls,
} from "motion/react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

// Expose React globally too — some library/runtime paths expect window.React.
if (typeof window !== "undefined") { window.React = React; window.ReactDOM = ReactDOM; }
