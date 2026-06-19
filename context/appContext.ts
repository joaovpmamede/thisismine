import { createContext } from "react";
import type { AppState } from '../pages/_app';

export const initialState = {
  image: null,
  machine: null,
  color: null,
  type: null,
  icon: null,
  quote: null,
  design: null,
  logged: false,
  loggedUser: null,
  currentEvent: null,
  rotation: false,
  votingType: 'icons',
  votedSelection: [],
};

type AppContext = {
  state: AppState;
}

const AppContext = createContext<AppContext>({ state: initialState });

export default AppContext;
