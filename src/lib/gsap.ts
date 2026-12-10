"use client";

import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/** One place that registers GSAP's plugins, so every component imports the same setup. */
gsap.registerPlugin(Flip, ScrollTrigger, useGSAP);

/** Motion only runs inside this query; reduced-motion users get the finished page. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export const motionOk = () => typeof window !== "undefined" && window.matchMedia(MOTION_OK).matches;

export { gsap, Flip, ScrollTrigger, useGSAP };
