/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface Window {
  filterDishesByCity?: (cityName: string) => void;
  applyDishFilter?: (filter: string) => void;
  highlightCity?: (cityName: string) => void;
  preloadPlanner?: (days: number, cities: string[]) => void;
}
