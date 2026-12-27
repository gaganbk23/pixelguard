# PixelGuard AI — Autonomous Self-Correcting Image Generation & Repair Agent

**Live App:** https://vercel.app  
**Judge Demo Access Code:** `12345678`

## Problem Statement
Standard text-to-image tools rely on single-pass generation. Vague user prompts produce generic results, and common AI rendering defects (distorted hands, warped faces, broken proportions) force users into tedious manual trial-and-error regeneration.

## Solution
**PixelGuard AI** is an autonomous, multi-step AI agent that acts as both a Creative Director and a Visual QA Inspector. Instead of stopping after one generation, it runs a closed-loop self-correction pipeline—expanding prompts, generating or repairing images, inspecting visual quality with a Vision LLM, and automatically refining outputs until they pass inspection.

## 3-Step Autonomous Agent Pipeline
1. **Prompt Architect (`@cf/google/gemma-4-26b-a4b-it`):** Transforms short, vague user ideas into rich, structured visual specifications (lighting, composition, camera perspective, and textures).
2. **Image Generator & Repair Engine (`@cf/black-forest-labs/flux-2-klein-4b`):** Synthesizes high-resolution images or repairs existing uploaded images with Automatic or Manual correction modes.
3. **Vision Critic & Self-Correction Loop (`@cf/meta/llama-4-scout-17b-16e-instruct`):** Evaluates the generated output against the original intent and visual quality criteria, automatically triggering corrective regeneration if defects are detected.

## Tech Stack
* **Frontend & Backend:** Next.js (App Router), TypeScript, Tailwind CSS
* **AI Agent Orchestration:** Cloudflare Workers AI (LLM + Image Generation + Vision Inspection)
* **Deployment:** Vercel

## Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com
   cd pixelguard
