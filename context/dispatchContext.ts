import { createContext } from "react";
import type { AppStateDispatch } from '../pages/_app';

const DispatchContext = createContext<AppStateDispatch>(() => {});

export default DispatchContext;