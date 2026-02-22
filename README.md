# Floating Hero Section – Legal Work Platform

A pixel-inspired recreation of the “Legal Work Platform” hero section using **Next.js 16 (App Router)** and **Tailwind CSS**.

This project replicates a modern floating UI hero layout with animated cards, responsive design, and a light/dark theme toggle.

---

## 🚀 Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- Lucide React (icons)

---

## ✨ Features

- Responsive split layout (Text + Floating Cards)
- Reusable `FloatingCard` component
- Custom `PortalCard` variant
- Smooth floating animation
- Light / Dark theme toggle (Sun / Moon button)
- Blurred decorative background cylinders
- Clean typography hierarchy
- Desktop-first pixel alignment

---

## 📁 Folder Structure

```

floating-hero/
│
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── FloatingCard.tsx
│   ├── PortalCard.tsx
│
├── public/
├── package.json
└── README.md

````

---

## 🖥️ Getting Started

### 1️⃣ Install dependencies

```bash
npm install
````

### 2️⃣ Run development server

```bash
npm run dev
```

Then open:

```
http://localhost:3000
```

---

## 🎯 Design Highlights

* Floating cards positioned using absolute layout
* Rotational transforms for organic layout feel
* Tailwind utility-first styling
* Controlled spacing for full-screen desktop layout
* Pixel-adjusted heading and paragraph proportions

---

## 🌗 Theme Toggle

The top-right icon switches between:

* Light mode ☀️
* Dark mode 🌙

Theme state is handled using React state for predictable behavior.

---

## 📌 Assignment Objective

Recreate the hero section design as closely as possible with:

* Clean component architecture
* Responsive layout
* Proper spacing & typography
* Reusable UI components
* Visual polish

