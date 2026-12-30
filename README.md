<h1 align="center">Amir Temur</h1>

<p align="center">An interactive website about the life of Amir Temur, built as a school project. In Uzbek.</p>

<p align="center"><b><a href="https://amir-temur-website.vercel.app">Open the live site</a></b></p>

<p align="center"><a href="https://amir-temur-website.vercel.app"><img src="docs/preview.jpg" width="100%" alt="Portrait of Amir Temur with his motto, &quot;Strength is in justice&quot;"></a></p>

## What is inside

- **3D statue** you can turn with the mouse
- **Timeline** of his life, starting in 1336
- **Map** with animated routes and city details
- **Four topics:** history, battles, empire and justice
- **Quiz** with 15 questions

## Tech stack

Next.js 15, React 19, Tailwind CSS, Three.js with React Three Fiber, Leaflet, GSAP and Framer Motion.

## Run locally

```bash
git clone https://github.com/temurbek2310/amir-temur.git
cd amir-temur
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```text
app/page.js        home page
app/components/    3D statue, map, timeline and navigation
app/tarix/         history
app/janglar/       battles
app/imperiya/      empire
app/adolat/        justice
app/testlar/       quiz
```
