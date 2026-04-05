# 📊 Job Tracker Dashboard

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Lucide React](https://img.shields.io/badge/Lucide-Icons-pink?logo=lucide)](https://lucide.dev/)

> *For the Spanish version, scroll down or click [here](#-versión-en-español).*

A modern, interactive Single Page Application (SPA) designed to track job applications. Built with a premium dark-mode glassmorphism design, it allows managing two distinct professional profiles simultaneously (Tech and Gastronomy) with real-time KPI updates and dynamic filtering.

Perfect for keeping your job search organized, tracking your funnel metrics (Applications -> Interviews -> Offers), and having your elevator pitch ready at a glance.

Created by **Lucas Facundo Palacios**.

---

## ✨ Features

- **Dual Profile Management:** Seamlessly toggle between "Tech" and "Gastronomy" roles.
- **Dynamic KPIs:** Real-time visual tracking of total applications, active interviews, and job offers.
- **Interactive Table:** Track applications with color-coded status dropdowns and direct links to actual job portals (LinkedIn, Bumeran, etc.).
- **Elevator Pitch Sidebar:** Dynamic quick-read summaries and skills tailored to the currently selected professional profile.
- **Modern UI/UX:** Premium dark theme, glassmorphism effects, tailored CSS variables, and smooth animations. Fully responsive down to mobile sizes.

## 🚀 Built With

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Pure Vanilla CSS (Variables, Flexbox, Grid, Transitions)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/lucasfpalacios/dashboard_jobs.git
   cd dashboard_jobs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open the app**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📂 Project Structure

- `/app/page.tsx`: Main dashboard component containing state management, initial data, and UI layout.
- `/app/globals.css`: Global design system, including CSS tokens, layout classes, animations, and responsive breakpoints.
- `/app/layout.tsx`: Root layout config and SEO metadata.

---

# 🇦🇷 Versión en Español

Un Dashboard interactivo de página única (SPA) diseñado para el seguimiento visual de postulaciones laborales. Construido con un diseño premium (dark-mode y glassmorphism), permite gestionar dos perfiles profesionales distintos simultáneamente (Tech y Gastronomía) con actualización de KPIs en tiempo real y filtros dinámicos.

Ideal para mantener tu búsqueda de empleo organizada, hacer seguimiento de tus embudos de conversión (Postulaciones -> Entrevistas -> Ofertas), y tener siempre a mano tu "elevator pitch".

Creado por **Lucas Facundo Palacios**.

## ✨ Características

- **Gestión Dual de Perfiles:** Alterna de forma fluida entre los roles "Tech" (Tecnología) y "Gastronomía", ajustando el contenido global en el acto.
- **KPIs Dinámicos:** Seguimiento visual en tiempo real de postulaciones totales, entrevistas activas y ofertas enviadas/recibidas.
- **Tabla Interactiva:** Seguimiento de postulaciones con selectores de estado (dropdowns) codificados por colores y enlaces directos a los portales de empleo reales.
- **Barra Lateral de Elevator Pitch:** Resúmenes dinámicos y skills adaptados al perfil profesional seleccionado para saber siempre cómo "venderte".
- **UI/UX Moderno:** Tema oscuro premium, efectos de cristal (glassmorphism), variables CSS personalizadas y animaciones fluidas. Totalmente responsivo para móviles y escritorio.

## 🚀 Tecnologías

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Vanilla CSS puro (Variables, Flexbox, Grid, Animaciones)
- **Íconos:** [Lucide React](https://lucide.dev/)

## 🛠️ Instalación y Uso

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/lucasfpalacios/dashboard_jobs.git
   cd dashboard_jobs
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir la aplicación**
   Navega a [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

## 📂 Estructura del Proyecto

- `/app/page.tsx`: Componente principal del dashboard que contiene la lógica de estado, datos iniciales y maquetación UI.
- `/app/globals.css`: Sistema de diseño global, incluye variables (tokens de diseño) CSS, animaciones y media queries (responsive).
- `/app/layout.tsx`: Layout raíz y configuración de metadatos SEO.
