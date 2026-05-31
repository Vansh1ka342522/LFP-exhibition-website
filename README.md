# LFP Exhibition Website - Asset Drop-In Guide

Welcome! Your **Shelter Dog Advocacy Exhibition Website** is fully created, coded, and designed. The website is styled with your precise brand colors: **Dark Crimson Red (`#880000`)** and **Warm Wheat Peach (`#eca25d`)**, and features a subtle floating dog paw animation in the background, interactive tabs, a process journal quotes slider, and a simulated advocacy ripple diagram.

To make the site show your real work seamlessly, we have built a **dynamic image fallback engine**. When you open the website right now, instead of broken images or generic grey boxes, it displays **beautiful styled cards with clear instructions** indicating exactly which file it's looking for.

Once you copy your files into the `images` folder, the website will **automatically detect them and display them in high resolution**!

---

## 📂 Asset Placement Map

Please create a folder named `images` in this directory (if it is not already there) and add your assets with the following **exact filenames**:

### 1. Posters & Sign-Up Sheets
- **`images/poster1.png`**: Your first designed advocacy poster. Displays in the "What We've Done" section (Posters Tab) and the masonry gallery.
- **`images/poster2.png`**: Your second designed advocacy poster. Displays in the masonry gallery.
- **`images/poster3.png`**: Your third designed advocacy poster. Displays in the masonry gallery.
- **`images/signup_sheet.png`**: Your scanned volunteer signup sheet or sheet graphic. Displays in the "What We've Done" section (Signup Tab) and the gallery.

### 2. Volunteering Photos
- **`images/volunteer1.jpg`**: A photo of you/your team volunteering. Displays in "The Why" collage (right offset card) and the gallery.
- **`images/volunteer2.jpg`**: A photo of community outreach, poster distribution, or running a booth. Displays in the gallery.

### 3. Context & Decor Images (Optional but recommended)
- **`images/hero_dog.jpg`**: A beautiful cinematic picture of a hopeful shelter dog looking into the light. Displays at the very top of your homepage in the hero grid.
- **`images/why_dog.jpg`**: A moving photo of kenneled dogs waiting. Displays in "The Why" collage (left card).
- **`images/campaign_visit.jpg`**: A photo of your team visiting local shelters or campaign hosting. Displays in the "What We've Done" section (Volunteering Tab).

> [!TIP]
> **File Formats**: If your images are `.jpg` instead of `.png` (or vice-versa), you can either:
> 1. Rename or convert the file to match the extension above.
> 2. Open `index.html` in a text editor and search for the image tag (e.g., search `poster1.png`) and change the extension to match your file (e.g., `poster1.jpg`).

---

## 🚀 How to Run the Website

You don't need any complex installation. Simply double-click the `index.html` file to open it in any standard web browser (Chrome, Edge, Safari, Firefox). 

Alternatively, if you want to run a local development server for testing:
1. Open terminal/PowerShell in this directory.
2. Run a simple Python server:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and navigate to `http://localhost:8000`.

---

## 🎨 Interactive Features Coded For You
- **Dynamic Header & Scroll Bar**: The header shrinks elegantly as you scroll down, and a gold-to-red progress indicator stretches across the top of the viewport representing how far you've read.
- **Floating Paws**: Small, faint, semi-transparent dog paw prints drift and rotate slowly across the warm background canvas.
- **Milestone Deliverables Tabs**: Seamlessly swap focus between *"Awareness Posters"*, *"Sign-up Sheets"*, and *"Volunteering Outreach"* inside the "What We Have Done" section.
- **Quotes Carousel**: Your process journal entry quotes are presented in a custom, elegant sliding card. It rotates automatically every 10 seconds, but pauses when you hover over it.
- **The Advocacy Ripple Effect**: A custom-designed vector interactive diagram demonstrating how LFP's product triggers conversations, posters draw interest, signups capture action, and visits drive adoptions. Click any node or text block to simulate the cascading impact.
- **Volunteering Interest Form**: A glassmorphism form card with active validation. Submitting it displays a custom, gold-accented success toast alert on the bottom right of the screen.
- **Exhibition Masonry Gallery**: Your pictures are structured in a modern staggered masonry grid. Clicking the category filter buttons ("All", "Posters", "Volunteering") triggers a beautiful scaling sort animation.
