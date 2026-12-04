# Visual language: warm contemporary product UI

**Date:** 2026-09-20
**Status:** accepted

## Decision

PanPal keeps the existing brand palette (pink, amber, espresso, dough, milk) and replaces the Cooking Mama stamp / pixel look with a warm contemporary product UI.

Widgets in `src/widgets` remain the visual source of truth. Do not add a design-system package.

## Why

Hard offset shadows, thick espresso outlines, and playful wiggle / bounce / pop-in motion fight the product tone: practical, calm, visual, and trustworthy.

## Keep

- Brand color tokens
- Plus Jakarta Sans
- Local widgets wrapping Radix and Tailwind
- Chef-hat mark and food empty-state icons, used quietly

## Retire

- Stamp shadows (`shadow-stamp*`)
- Blocky pixel radius as the default
- Playful motion (`animate-wiggle`, `animate-pop-in`, `animate-bounce-soft`, sticker shimmer)
- Thick espresso rings (`border-2 border-foreground`) as default chrome
