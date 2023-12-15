import type { NextPage } from 'next';
import { useState, useContext, useCallback, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import AppContext from '../context/appContext';
import DispatchContext from '../context/dispatchContext';
import Button from '../components/Button';

const Machine: NextPage = () => {
  const { state } = useContext(AppContext);
  const dispatch = useContext(DispatchContext);
  const { machine } = state;

  const [selected, setSelected] = useState<AppContext['state']['machine']>(machine);

  const handleMachineSelection = useCallback(
    (e: any, type: string) => {
      e.preventDefault();
      setSelected(type);
      dispatch({ type: 'update', key: 'machine', value: type });
    },
    [dispatch, setSelected]
  );

  useEffect(() => {
    dispatch({ type: 'update', key: 'color', value: null });
  }, []);

  const [machines, setMachines] = useState([]);
  useEffect(() => {
    async function loadPosts() {
      const response = await fetch(`${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp-json/uniqos/v1/machine-models`);
      if(!response.ok) {
        return;
      }

      const machines = await response.json();
      setMachines(machines);
    }

    loadPosts();
  }, []);

  return (
    <div>
      <div className="selection-container">
        <h3 className="selection-title">
          Escolhe
          <br /> a tua máquina
        </h3>
        <div className="selection">
          <ul className="selection-grid selection-grid--2">
            {machines.map((machine: any, index: number) => {
              return (
                <li
                  className={`selection-item ${
                    selected && selected === machine.type
                      ? 'selection-selected'
                      : ''
                  }`}
                  key={machine.id}
                  onClick={(e) => handleMachineSelection(e, machine.type)}
                >
                  <Image
                    layout="intrinsic"
                    src={machine.image}
                    width="214"
                    height="337"
                    alt={machine.name}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <footer className="footer">
        <div className="footer__btns">
          <Button dir="leftBtn" bgcolor="#929096">
            <Link href={'/'}>Voltar</Link>
          </Button>

          {!machine && (
            <Button dir="rightBtn" bgcolor="#929096">
              <p>Avançar</p>
            </Button>
          )}
          {machine && (
            <Button dir="rightBtn" bgcolor="#36333F">
              <Link href={'/color'}>Avançar</Link>
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default Machine;
