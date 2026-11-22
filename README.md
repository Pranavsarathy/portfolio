# Pranav S — Portfolio Website

A personal portfolio for **Pranav S** (B.Tech in Artificial Intelligence & Data Science, Machine Learning & Full-Stack Developer), styled with an aesthetic inspired by the **Fernhollow Night Flower Valley** experience.

## ✨ Features & Architecture

1. **Interactive 3D Night Valley of Flowers (Three.js)**
   - Thousands of bioluminescent point-sprite flowers and leaves undulating across a terrain map.
   - Procedural camera flight path looping through the valley.
   - Mouse repulsion physics: points push away from the cursor in screen space, nearby points glow brighter, and the camera tilts toward the cursor.
   - Interactive hover transition on the hero explore circle: slows down flight, disperses flower particles into floating stardust, and muffles ambient audio.
   - Virtual scroll multiplier for mouse wheel and touch gestures.

2. **Built-in Generative Ambient Synthesizer (Web Audio API)**
   - No external audio dependencies or broken audio files.
   - Synthesizes a calming, ethereal pentatonic harmonic drone (Eb, Bb, D) with analog detuning, dynamic delay feedback, and real-time low-pass filter sweeps.
   - Controlled by the bottom-right sound toggle with animated sound waves.

3. **Complete Resume & Portfolio Showcase**
   - **Hero Section**: High-impact editorial headline (`Antonio` typography), location tag, and status badge.
   - **About Section**: Core engineering philosophy, quick contact pills, and key metrics (7.74 CGPA, 7+ Projects, HackImpact '25 Finalist).
   - **Skills Matrix**: Categorized glassmorphism cards for AI & ML (NumPy, Pandas, Matplotlib), Programming & DSA (Python, Java, SQL, R Basic), Modern Tools (Hugging Face, Firebase, Vercel, Docker, AWS), and Creative Soft Skills (Video Editing, Content Creation, Content Analysis).
   - **Selected Works (Projects)**: 7 featured projects (Nexus AI, Powerful AI Agent, Own Business Intelligence, AI Resume Analysis, AI GPT, Traffic Detection System, Data Visualization Application) with category filter tabs and an interactive **Inspect Architecture modal** detailing problem statements, technical architecture, and tech stacks.
   - **Journey Timeline**: Dual education and internship/diploma timeline plus certifications block (NASSCOM, AICTE, HackImpact).
   - **Contact Section**: Direct transmission contact form, one-click copy buttons for email & phone with toast alerts, and social links.

## 🚀 How to Run Locally

Simply double-click `index.html` in your file explorer to open it directly in Google Chrome, Microsoft Edge, Brave, or Firefox.

Or run a local development server:
```bash
python -m http.server 3000
```
Then navigate to `http://localhost:3000`.

## 📁 File Structure

- [index.html](file:///c:/Users/Asus/OneDrive/Documents/Desktop/my%20portfolio/index.html) — Structure, semantic markup, and sections.
- [style.css](file:///c:/Users/Asus/OneDrive/Documents/Desktop/my%20portfolio/style.css) — Design tokens (`--u` fluid units), responsive layout, glassmorphism, and modal styling.
- [script.js](file:///c:/Users/Asus/OneDrive/Documents/Desktop/my%20portfolio/script.js) — Three.js particle valley engine, Web Audio ambient synthesizer, project architecture data, and UI interactions.
