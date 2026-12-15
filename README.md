# Ayilyam Tours & Travels — Web Platform

A modern, interactive travel and fleet booking web application built for **Ayilyam Tours & Travels**, serving travelers across **Kozhikode (Calicut), Balussery, Thiruvambady, and Thambalamanna**. Designed as a high-converting, frontend-driven experience with instant **branch-routed WhatsApp booking** and zero backend friction.

## ✨ Key Features

- **Dynamic Hero Showcase:** Features rotating editorial headlines, interactive destination/trip-type selectors, and quick trust highlights (`1000+ Happy Travelers`, `Premium Travel Buses`, `Safe & Reliable Journeys`).
- **Curated Tour Packages:** Categorized itineraries across **1 Day Destinations** (Athirappilly, Munnar, Vagamon, Wayanad), **1 Day 2 Night** trips, **3 Day 4 Night** circuits (Mysore, Ooty, Coorg, Chikmagalur, Goa), and **Premium Pan-India Tours** (Rajasthan, Manali, Kashmir, Ladakh, Andaman).
- **Interactive Fleet Gallery & Lightbox:** Showcases the complete vehicle lineup—**49 Seater Tourist Bus**, **34 Seater Tourist Bus**, **Tempo Traveller (12–17 Seater)**, **4x4 Jeep**, and **Force Cruiser (10–13 Seater)**—with multi-photo carousels and fullscreen zoom inspection.
- **Custom Tour Package Builder ("Ayilyam Bespoke Tour"):**
  - Multi-destination tag selector with quick-pick suggestions.
  - Interactive vehicle type cards, start date picker, trip duration stepper, and passenger counter.
  - Pickup/drop-off location inputs, special notes, and contact details.
  - **Real-Time Itinerary Summary Card:** Live-updates the selected destinations, vehicle, dates, duration, pickup point, and headcount as the user fills out the form.
- **Multi-Branch WhatsApp Integration:** Clicking any booking or quote CTA opens a **Branch Selection Modal** (`Thiruvambady & Thambalamanna` or `Balussery`) that automatically compiles all selected package or custom itinerary details into a pre-formatted WhatsApp message directed to the chosen branch.
- **Brand Trust & Social Proof:** Includes *The Ayilyam Promise* value grid, verified traveler testimonials carousel, and direct multi-branch contact footers.

## 🛠️ Tech Stack

- **Frontend:** React, Vite, JavaScript / TypeScript
- **Styling & Animations:** Tailwind CSS, GSAP / Framer Motion
- **Booking Flow:** Direct WhatsApp Deep-Linking (`wa.me` / `api.whatsapp.com`) with dynamic query encoding

## 🚀 Getting Started

```bash
# Clone the repository
git clone [https://github.com/](https://github.com/)<your-username>/<repo-name>.git

# Navigate into the project directory
cd <repo-name>

# Install dependencies
npm install

# Start the development server
npm run dev
