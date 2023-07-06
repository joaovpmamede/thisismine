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
  const images = ['prime', 'iluma']; //'one',

  const handleMachineSelection = useCallback(
    (e: any, index: number) => {
      e.preventDefault();
      setSelected(images[index]);
      dispatch({ type: 'update', key: 'machine', value: images[index] });
    },
    [dispatch, setSelected]
  );

  useEffect(() => {
    dispatch({ type: 'update', key: 'color', value: null });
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
            {images.map((image, index) => {
              return (
                <li
                  className={`selection-item ${
                    selected && images.indexOf(selected) === index
                      ? 'selection-selected'
                      : ''
                  }`}
                  key={`machine${index}`}
                  onClick={(e) => handleMachineSelection(e, index)}
                >
                  <Image
                    layout="intrinsic"
                    src={`/images/machine_${image}.png`}
                    width="214"
                    height="337"
                    alt={image}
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
