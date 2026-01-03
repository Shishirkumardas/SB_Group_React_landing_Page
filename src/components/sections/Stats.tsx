"use client";

import { StatsCard } from "../cards/StatsCard";

export function Stats() {
  return (
    <section className="bg-secondary py-20">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-6">
        <StatsCard value="150+" title="Doctors" />
        <StatsCard value="20+" title="Departments" />
        <StatsCard value="24/7" title="Emergency" />
        <StatsCard value="50k+" title="Patients Served" />
      </div>
    </section>
  );
}
