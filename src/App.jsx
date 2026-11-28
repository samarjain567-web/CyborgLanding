import React, { useState } from 'react';
import HeaderManual from './components/HeaderManual';
import HeroBlueprint from './components/HeroBlueprint';
import SpecMatrix from './components/SpecMatrix';
import VernierCaliper from './components/VernierCaliper';
import ColophonFooter from './components/ColophonFooter';

export default function App() {
  const [theme, setTheme] = useState('light'); // 'light' (Daylight Blueprint) | 'dark' (Night Lab)

  return (
    <div className="manual-app" data-theme={theme}>
      {/* Background Architectural Grid Rules */}
      <div className="blueprint-paper-grid" aria-hidden="true" />

      {/* Razor-Thin Architectural Header */}
      <HeaderManual theme={theme} setTheme={setTheme} />

      {/* Main Technical Sections */}
      <main id="main-content">
        {/* Section 01: Asymmetrical Split Hero & Vector CAD Schematic */}
        <HeroBlueprint />

        {/* Section 02: Structured Technical Specification Matrix */}
        <SpecMatrix />

        {/* Section 03: Tactile Vernier Caliper & Stress-Test Simulator */}
        <VernierCaliper />
      </main>

      {/* Section 04: Engineering Colophon & Barcode Footer */}
      <ColophonFooter />
    </div>
  );
}
