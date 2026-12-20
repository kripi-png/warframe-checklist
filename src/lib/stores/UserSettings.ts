import { PersistedState } from 'runed';

export type UserSettings = {
  language: 'en';
  hideCompleted: boolean;
  hideCompletedSections: boolean;
  lockedDisplayState: 'highlighted' | 'hidden' | 'off';
  includeHelminthSacrifice: boolean;
  masteryRank: number;
  [key: `section_open::${string}`]: boolean;
};

export type UserSettingsKey = keyof UserSettings;

type DefaultSettings = Omit<UserSettings, `section_open::${string}`>;

const defaultSettings = {
  language: 'en',
  hideCompleted: false,
  hideCompletedSections: false,
  lockedDisplayState: 'highlighted',
  includeHelminthSacrifice: true,
  masteryRank: 30,
} satisfies DefaultSettings;

export function createSettingsStore() {
  const state = new PersistedState<UserSettings>(
    'user_settings',
    defaultSettings as UserSettings,
  );

  // Merge new defaults while preserving existing user preferences.
  state.current = {
    ...defaultSettings,
    ...state.current,
  };

  return {
    get settings(): DefaultSettings {
      return state.current;
    },

    setSetting<K extends UserSettingsKey>(
      key: K,
      value: UserSettings[K],
    ): void {
      state.current = {
        ...state.current,
        [key]: value,
      };
    },

    removeSetting(key: UserSettingsKey): void {
      const copy = { ...state.current };
      delete copy[key];
      state.current = copy;
    },

    reset(): void {
      state.current = { ...defaultSettings };
    },

    isSectionOpen(sectionId: string): boolean {
      return state.current[`section_open::${sectionId}`] ?? true;
    },

    toggleSectionOpen(sectionId: string): void {
      const key: `section_open::${string}` = `section_open::${sectionId}`;

      if (state.current[key] === false) {
        this.removeSetting(key);
      } else {
        this.setSetting(key, false);
      }
    },
  };
}

export const settingsStore = createSettingsStore();
