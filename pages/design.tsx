import type { NextPage } from 'next';
import { useState, useContext, useCallback, useEffect } from 'react';
import Link from 'next/link';

import AppContext from '../context/appContext';
import DispatchContext from '../context/dispatchContext';
import Button from '../components/Button';
import styles from '../styles/Design.module.css';
import veevAzul1 from '../assets/images/veev-azul-1.png';
import veevAzul2 from '../assets/images/veev-azul-2.png';
import veevAzul3 from '../assets/images/veev-azul-3.png';
import veevRoxo1 from '../assets/images/veev-roxo-1.png';
import veevRoxo2 from '../assets/images/veev-roxo-2.png';
import veevRoxo3 from '../assets/images/veev-roxo-3.png';

const designs = {
  azul: [
    { id: '1', image: veevAzul1, name: 'VEEV azul design 1' },
    { id: '2', image: veevAzul2, name: 'VEEV azul design 2' },
    { id: '3', image: veevAzul3, name: 'VEEV azul design 3' },
  ],
  roxo: [
    { id: '1', image: veevRoxo1, name: 'VEEV roxo design 1' },
    { id: '2', image: veevRoxo2, name: 'VEEV roxo design 2' },
    { id: '3', image: veevRoxo3, name: 'VEEV roxo design 3' },
  ],
};

const Design: NextPage = () => {
  const {
    state: { color, design },
  } = useContext(AppContext);
  const dispatch = useContext(DispatchContext);
  const [selected, setSelected] =
    useState<AppContext['state']['design']>(design);

  const colorDesigns = color === 'azul' || color === 'roxo' ? designs[color] : [];

  const handleDesignSelection = useCallback(
    (e: any, selectedDesign: string) => {
      e.preventDefault();
      setSelected(selectedDesign);
      dispatch({ type: 'update', key: 'design', value: selectedDesign });
      dispatch({ type: 'update', key: 'type', value: 'design' });
    },
    [dispatch, setSelected]
  );

  useEffect(() => {
    dispatch({ type: 'update', key: 'type', value: 'design' });
    dispatch({ type: 'update', key: 'icon', value: null });
    dispatch({ type: 'update', key: 'quote', value: null });
  }, []);

  return (
    <div>
      <div className="selection-container">
        <h3 className="selection-title">
          Escolhe
          <br /> o teu design
        </h3>
        <div className="selection">
          <ul className="selection-grid">
            {colorDesigns.map((item) => {
              return (
                <li
                  className={`selection-item ${
                    selected && selected === item.id ? 'selection-selected' : ''
                  } ${styles.item}`}
                  key={item.id}
                  onClick={(e) => handleDesignSelection(e, item.id)}
                >
                  <img
                    className={styles.image}
                    src={item.image.src}
                    alt={item.name}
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
            <Link href={'/color'}>Voltar</Link>
          </Button>

          {!selected && (
            <Button dir="rightBtn" bgcolor="#929096">
              <p>Avançar</p>
            </Button>
          )}
          {selected && (
            <Button dir="rightBtn" bgcolor="#36333F">
              <Link href={'/preview'}>Avançar</Link>
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default Design;
