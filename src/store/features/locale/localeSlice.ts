import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  DEFAULT_LOCALE,
  type Locale,
  isLocale,
  saveStoredLocale,
} from "@/lib/locale";

export type LocaleState = {
  locale: Locale;
  hydrated: boolean;
};

const initialState: LocaleState = {
  locale: DEFAULT_LOCALE,
  hydrated: false,
};

const localeSlice = createSlice({
  name: "locale",
  initialState,
  reducers: {
    hydrateLocale(state, action: PayloadAction<Locale>) {
      state.locale = isLocale(action.payload) ? action.payload : DEFAULT_LOCALE;
      state.hydrated = true;
    },
    setLocale(state, action: PayloadAction<Locale>) {
      if (!isLocale(action.payload)) return;
      state.locale = action.payload;
      state.hydrated = true;
      saveStoredLocale(action.payload);
    },
  },
});

export const { hydrateLocale, setLocale } = localeSlice.actions;
export default localeSlice.reducer;
