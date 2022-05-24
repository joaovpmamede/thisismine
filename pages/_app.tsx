import React, { useReducer } from 'react';
import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

import AppContext, { initialState } from "../context/appContext";
import DispatchContext from "../context/dispatchContext";

import { Iqos } from '../components/Icons/iqos';
import { Uniqos } from '../components/Icons/uniqos';
import Button from '../components/Button';

export type AppState = {
  machine: number | null;
  type: string | null;
  image: string | null;
  icon: string | null;
  quote: string | null;
}

export type ValueOf<T> = T[keyof T];

export type AppAction = {
  type: 'update';
  key: keyof AppState;
  value: ValueOf<AppState>;
}

export type AppStateDispatch = React.Dispatch<AppAction>;

const reducer = (state: AppState, action: AppAction) => {
  switch (action.type) {
    case "update":
      return { ...state, [action.key]: action.value };
  }
}

const MyApp = ({ Component, pageProps }: AppProps) => {

  const [state, dispatch] = useReducer(reducer, initialState);
  const { type } = state;

  const router = useRouter();

  const handleType = (type: string) => {
    dispatch({ type: 'update', 'key': 'type', value: type });
    router.push(`/${type}`);
  }

  const currentPage = router.pathname;

  return (
    <DispatchContext.Provider value={dispatch}>
      <AppContext.Provider value={{ state }}>
        <>
          <Head>
            <title>This is mine</title>
          </Head>
          <header className="header">
            {type && (currentPage === '/icons' || currentPage === '/quotes' || currentPage === '/portrait') ?
              <div className="header__type">
                <Button height={40} color={type === 'portrait' ? '#75D0D1' : '#36333F'} bgcolor={type === 'portrait' ? '#36333F' : '#fff'} bordercolor={type === 'portrait' ? '#36333F' : '#75D0D1'} onClick={() => handleType('portrait')}>portrait</Button>
                <Button height={40} color={type === 'icons' ? '#75D0D1' : '#36333F'} bgcolor={type === 'icons' ? '#36333F' : '#fff'} bordercolor={type === 'icons' ? '#36333F' : '#75D0D1'} onClick={() => handleType('icons')}>life icon</Button>
                <Button height={40} color={type === 'quote' ? '#75D0D1' : '#36333F'} bgcolor={type === 'quote' ? '#36333F' : '#fff'} bordercolor={type === 'quote' ? '#36333F' : '#75D0D1'} onClick={() => handleType('quote')}>quote</Button>
              </div> : <div></div>
            }
            <Link href="/" passHref={true}>
              <Uniqos href="/" />
            </Link>
            <div className="iqos"><Iqos /></div>
          </header>
          <Component {...pageProps} />
        </>
      </AppContext.Provider>
    </DispatchContext.Provider>
  );
}

export default MyApp;
