"use client";

// Єдине місце, де підключається GSAP і реєструються його плагіни.
// В анімаціях імпортуємо звідси: import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
