import { createContext } from "react";
import type { AppState } from '../pages/_app';

export const initialState = {
  image: null,
  machine: null,
  type: null,
  icon: null,
  quote: null,
};

type AppContext = {
  state: AppState;
}

const AppContext = createContext<AppContext>({ state: initialState });

export default AppContext;