"use client";

// Єдине місце, де підключається GSAP і реєструються його плагіни.
// В анімаціях імпортуємо звідси: import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };
