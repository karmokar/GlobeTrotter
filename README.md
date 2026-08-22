# GlobeTrotter 🌍

GlobeTrotter is a full-stack travel itinerary planner that helps users seamlessly plan their next adventure. From discovering popular destinations and exploring local activities to building day-by-day schedules and calculating automated trip budgets, GlobeTrotter puts everything you need for trip planning in one place.

## ✨ Features

*   **Interactive Itinerary Builder:** Create trips, add customizable stops, and set start/end dates.
*   **Destination & Activity Discovery:** Search through a rich database of cities and attractions (powered by the OpenTripMap API).
*   **Automated Budget Tracking:** Calculates estimated accommodation, meals, activities, and transport costs automatically based on destination cost indexes.
*   **Smart Auto-Suggest:** Auto-scrolling destination suggestions that instantly populate your itinerary builder with a single click.
*   **Secure Authentication:** Full user signup, login, and session management.
*   **Responsive Modern UI:** Built with Tailwind CSS and shadcn/ui for a premium, sleek dark-blue aesthetic.

## 🛠️ Tech Stack

**Frontend**
*   React (via Vite)
*   Tailwind CSS
*   shadcn/ui & Lucide React (Icons)
*   React Router DOM
*   Axios

**Backend**
*   Node.js & Express
*   Sequelize ORM
*   JWT (JSON Web Tokens) for Authentication
*   Axios (for external API data seeding)

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

*   [Node.js](https://nodejs.org/) (v16 or higher recommended)
*   A SQL Database (MySQL/PostgreSQL) supported by Sequelize
*   An API key from [OpenTripMap](https://opentripmap.io/)

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
