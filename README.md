# Modern Developer Portfolio (React + Vite)

A clean, minimalist portfolio with a centered hero, typewriter roles, floating navbar, dark/light mode, and lightweight particle background.

## Features
- Dark/light mode toggle (persisted)
- Hero section with typewriter (“Frontend Developer | Designer | Innovator”)
- Floating navbar with anchors: Home / About / Skills / Projects / Contact
- Rounded profile avatar with soft shadow
- Canvas particles background (lightweight)

## Getting started

### Install
```sh
npm install
```

### Run dev server
```sh
npm run dev
```

### Build for production
```sh
npm run build
```

## Customize
- Edit `src/components/Hero.jsx` to change your name, headline, and roles.
- Swap the avatar style in `.avatar` (in `src/styles.css`) for a real image if you prefer.
- Update colors in CSS variables under `:root` and `[data-theme="dark"]`.
- Add more sections by creating components and linking from the navbar anchors.

## Notes
This project is scaffolded with Vite + React 18. No heavy UI libraries are used; styles are handcrafted with CSS for simplicity and performance.
