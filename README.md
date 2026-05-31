# 🎬 Animated Website — Two Good Co. Inspired

> A modern animated and fully responsive website inspired by Two Good Co., built with HTML, CSS, and JavaScript featuring smooth scroll animations and immersive UI interactions.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-brightgreen?style=for-the-badge)](https://animated-website-pi-ochre.vercel.app/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://greensock.com/gsap/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

---

## 🌐 Live Demo

**[animated-website-pi-ochre.vercel.app](https://animated-website-pi-ochre.vercel.app/)**

---

## 📖 About

A frontend challenge project recreating the aesthetic and interactions of the **Two Good Co.** website. The focus was on mastering GSAP ScrollTrigger animations, Locomotive Scroll integration, parallax image effects, and custom cursor interactions — all without any frontend framework.

Key challenge: making Locomotive Scroll and GSAP ScrollTrigger work together correctly, including a mobile fallback where Locomotive is disabled and native scroll is used instead.

---

## ✨ Features

- 🚂 **Locomotive Scroll** — Smooth scroll with lerp effect on desktop
- 🎬 **GSAP + ScrollTrigger** — Scroll-driven animations throughout the page
- 🖼️ **Parallax Images** — Hero and section images scroll at different speeds using `data-scroll-speed`
- 🖱️ **Custom Cursor** — Pink circular cursor that scales in/out on hover over product cards
- 🔼 **Navbar Scroll Animation** — Logo and nav links animate out as user scrolls down
- 📱 **Mobile Responsive** — Locomotive disabled on mobile; native scroll + GSAP used instead
- 🃏 **Expandable Cards** — Product detail cards expand on hover with CSS transition
- 💡 **Page Load Animation** — Hero text and image fade/slide in on load

---

## 🛠️ Tech Stack

| Technology | Usage |
|-----------|-------|
| HTML5 | Semantic page structure |
| CSS3 | Flexbox, Grid, Custom cursor, Transitions |
| JavaScript (Vanilla) | DOM, Events, Mobile detection |
| GSAP 3.13 | Animations, page load, navbar scroll |
| GSAP ScrollTrigger | Scroll-driven animation timeline |
| Locomotive Scroll 3.5.4 | Smooth scroll on desktop |
| Remix Icons | Nav icons |
| Google Fonts (Montserrat) | Typography |
| Vercel | Deployment |

---

## 📁 Project Structure

```
Animated-Website/
├── index.html       # Main HTML — nav, page1-3, footer
├── style.css        # All styles — layout, animations, responsive
└── script.js        # GSAP + Locomotive Scroll + cursor logic
```

---

## ⚙️ Key Implementation Details

### Locomotive + ScrollTrigger Integration
```javascript
// ScrollTrigger uses Locomotive's scroll position as proxy
ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
        return arguments.length
            ? locoScroll.scrollTo(value, 0, 0)
            : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    }
});
locoScroll.on("scroll", ScrollTrigger.update);
```

### Mobile Fallback
```javascript
// Locomotive disabled on mobile — native scroll used
const isMobile = window.innerWidth <= 768;
const scroller = isMobile ? window : "#main";

if (isMobile) {
    ScrollTrigger.refresh();
    return; // Skip Locomotive init
}
```

### Parallax Effect
```javascript
// All images scroll at different speeds
gsap.utils.toArray("#image-container img, .elem img").forEach((img) => {
    gsap.to(img, {
        y: "20%",
        scrollTrigger: { trigger: img, scroller, scrub: true }
    });
});
```

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/RashiSingh1/Animated-Website.git

cd Animated-Website
code .

# Open index.html with Live Server
```
> No build step needed — pure HTML/CSS/JS!

---

## 📸 Screenshots

<img width="1920" height="891" alt="2026-05-31 (6)" src="https://github.com/user-attachments/assets/05100fdc-0d1c-498e-8b1e-b4c036d4d490" />


---

## 🐛 Known Issues Fixed

| Issue | Fix Applied |
|-------|------------|
| Locomotive + ScrollTrigger conflict | Used `scrollerProxy` to sync both |
| Mobile scroll animations broken | Detect `isMobile`, skip Locomotive on mobile |
| Navbar links not hiding on scroll | GSAP `translate(-100%)` with scrub |

---

## 🎯 What I Learned

- Integrating GSAP ScrollTrigger with Locomotive Scroll using `scrollerProxy`
- Building a mobile fallback when smooth scroll libraries don't work on touch devices
- Creating parallax effects with `data-scroll-speed` and GSAP `scrub`
- Custom cursor animation with GSAP `scale` on mouse events
- Scroll-driven navbar animations with GSAP timeline

---

## 🔮 Future Plans

- [ ] Add preloader animation
- [ ] Improve mobile touch interactions
- [ ] Add more page sections

---

## 👩‍💻 Author

**Rashi Kumari**
- GitHub: [@RashiSingh1](https://github.com/RashiSingh1)
- LinkedIn: [linkedin.com/in/rashi-kumari-15987a321](https://www.linkedin.com/in/rashi-kumari-15987a321/)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

⭐ **If you found this helpful, please give it a star!**
