import { createContext } from 'svelte';
import type { WarframeStore } from '#lib/stores/createWarframeStore.ts';

export const checklistKey = Symbol('checklist');
export const [getChecklistContext, setChecklistContext] =
  createContext<WarframeStore>();
