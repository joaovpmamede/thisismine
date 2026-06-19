/* global window */

import React, { useReducer, useRef, useEffect, useState } from 'react';
import '../styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

import AppContext, { initialState } from '../context/appContext';
import DispatchContext from '../context/dispatchContext';

import { Iqos } from '../components/Icons/iqos';
import { Uniqos } from '../components/Icons/uniqos';
import Button from '../components/Button';

interface Selected {
  [key: string]: boolean;
}

export type AppState = {
  machine: string | null;
  type: string | null;
  color: string | null;
  image: string | null;
  icon: string | null;
  quote: string | null;
  design: string | null;
  logged: boolean;
  loggedUser: string | null;
  currentEvent: string | null;
  rotation: boolean;
  votingType: string;
  votedSelection: Array<string>;
};

export type ValueOf<T> = T[keyof T];

export type AppAction = {
  type: 'update';
  key: keyof AppState;
  value: ValueOf<AppState>;
};

export type AppStateDispatch = React.Dispatch<AppAction>;

const reducer = (state: AppState, action: AppAction) => {
  switch (action.type) {
    case 'update':
      return { ...state, [action.key]: action.value };
  }
};

const users = [
  { user: 'smoker', pass: '123' },
  { user: 'uniqos', pass: '123' },
  { user: 'uniqosvip', pass: '123' },
];

const MyApp = ({ Component, pageProps }: AppProps) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { type, logged, votingType, machine } = state;

  const [events, setEvents] = useState<any>([]);
  const userRef = useRef<HTMLInputElement>(null);
  const passRef = useRef<HTMLInputElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const router = useRouter();
  const currentPage = router.pathname;

  const handleType = (type: string) => {
    dispatch({ type: 'update', key: 'type', value: type });
    router.push(`/${type}`);
  };

  const handleLogin = () => {
    if (selectRef.current) {
      const event = selectRef.current.value;
      if (!event) {
        if (messageRef.current) {
          messageRef.current.innerHTML = 'Selecciona um festival';
          return false;
        }
      }
    }

    if (userRef.current && passRef.current) {
      const user = userRef.current.value;
      const pass = passRef.current.value;

      const valid = users.filter((u) => u.user === user && u.pass === pass);
      if (valid.length > 0) {
        dispatch({ type: 'update', key: 'logged', value: 'true' });
        dispatch({ type: 'update', key: 'loggedUser', value: user });
        window.localStorage.setItem(
          'usession',
          String(Date.now() + 24 * 60 * 60 * 1000)
        );
        window.localStorage.setItem('user', String(user));
      } else {
        if (messageRef.current) {
          messageRef.current.innerHTML = 'Dados inválidos';
        }
      }
    }
  };

  const handleVotingType = (type: string) => {
    dispatch({ type: 'update', key: 'votingType', value: type });
  };

  const setCurrentEvent = (event: string) => {
    window.localStorage.setItem('currentEvent', String(event));
    dispatch({ type: 'update', key: 'currentEvent', value: event });
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const uSession = window.localStorage.getItem('usession');
      const user = window.localStorage.getItem('user');
      const now = Date.now();
      if (uSession && now <= parseInt(uSession, 10)) {
        dispatch({ type: 'update', key: 'logged', value: 'true' });
        dispatch({ type: 'update', key: 'loggedUser', value: user });
      }
    }
  }, []);

  useEffect(() => {
    async function loadEvents() {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp-json/uniqos/v1/events`
      );
      if (!response.ok) {
        return;
      }

      const events = await response.json();

      if (events.length === 0) {
        setEvents(false);
        if (messageRef.current) {
          messageRef.current.innerHTML = 'Não existem festivais ativos';
        }
      } else if (events.length > 1) {
        setEvents(events);
      } else {
        window.localStorage.setItem('currentEvent', String(events[0]));
        dispatch({ type: 'update', key: 'currentEvent', value: events[0] });
      }
    }

    loadEvents();
  }, []);

  return (
    <DispatchContext.Provider value={dispatch}>
      <AppContext.Provider value={{ state }}>
        <>
          <Head>
            <title>This is mine</title>
          </Head>
          <header className="header">
            {type &&
            machine !== 'one' &&
            (currentPage === '/icons' ||
              currentPage === '/quote' ||
              currentPage === '/portrait') ? (
              <div className="header__type">
                {/* <Button height={40} color='#fff' bgcolor={type === 'portrait' ? '#36333F' : '#929096'} bordercolor={type === 'portrait' ? '#36333F' : '#75D0D1'} onClick={() => handleType('portrait')}>portrait</Button> */}
                <Button
                  height={40}
                  color="#fff"
                  bgcolor={type === 'icons' ? '#36333F' : '#929096'}
                  bordercolor={type === 'icons' ? '#36333F' : '#75D0D1'}
                  onClick={() => handleType('icons')}
                >
                  life icon
                </Button>
                <Button
                  height={40}
                  color="#fff"
                  bgcolor={type === 'quote' ? '#36333F' : '#929096'}
                  bordercolor={type === 'quote' ? '#36333F' : '#75D0D1'}
                  onClick={() => handleType('quote')}
                >
                  quote
                </Button>
              </div>
            ) : currentPage === '/voting' ? (
              <div className="header__type">
                <Button
                  height={40}
                  color="#fff"
                  bgcolor={votingType === 'icons' ? '#36333F' : '#929096'}
                  onClick={() => handleVotingType('icons')}
                >
                  life icon
                </Button>
                <Button
                  height={40}
                  color="#fff"
                  bgcolor={votingType === 'quotes' ? '#36333F' : '#929096'}
                  onClick={() => handleVotingType('quotes')}
                >
                  quote
                </Button>
              </div>
            ) : (
              <div></div>
            )}
            <Link href="/" passHref={true}>
              <Uniqos href="/" />
            </Link>
            <div className="iqos">
              <Iqos />
            </div>
          </header>
          {logged && <Component {...pageProps} />}
          {!logged && (
            <div className="login">
              <h1 className="login__title">Login</h1>
              <label className="login__label">User</label>
              <input
                className={[
                  'login__input',
                  !events ? 'login__input--disabled' : '',
                ].join(' ')}
                name="user"
                type="text"
                ref={userRef}
                disabled={!events ? true : false}
              />
              <label className="login__label">Password</label>
              <input
                className={[
                  'login__input',
                  !events ? 'login__input--disabled' : '',
                ].join(' ')}
                name="pass"
                type="password"
                ref={passRef}
                disabled={!events ? true : false}
              />
              {events.length > 1 && (
                <div className="">
                  <label className="login__label">Selecciona um festival</label>
                  <select
                    onChange={(e) => setCurrentEvent(e.target.value)}
                    className="login__select"
                    ref={selectRef}
                  >
                    <option value="">--Selecciona um festival--</option>
                    {events.map((event: any, index: number) => (
                      <option key={index} value={event}>
                        {event}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <button className="login__btn" onClick={() => handleLogin()}>
                Login
              </button>
              <p className="login__message" ref={messageRef}></p>
            </div>
          )}
        </>
      </AppContext.Provider>
    </DispatchContext.Provider>
  );
};

export default MyApp;
