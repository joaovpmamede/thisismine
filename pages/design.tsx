import type { NextPage } from 'next';
import { useState, useContext, useCallback, useEffect } from 'react';
import Link from 'next/link';

import AppContext from '../context/appContext';
import DispatchContext from '../context/dispatchContext';
import Button from '../components/Button';
import styles from '../styles/Design.module.css';
import veevAzul1Design from '../assets/images/veev-azul-1-design.png';
import veevAzul2Design from '../assets/images/veev-azul-2-design.png';
import veevAzul3Design from '../assets/images/veev-azul-3-design.png';
import veevRoxo1Design from '../assets/images/veev-roxo-1-design.png';
import veevRoxo2Design from '../assets/images/veev-roxo-2-design.png';
import veevRoxo3Design from '../assets/images/veev-roxo-3-design.png';

const designs = {
  azul: [
    { id: '1', image: veevAzul1Design, name: 'VEEV azul design 1' },
    { id: '2', image: veevAzul2Design, name: 'VEEV azul design 2' },
    { id: '3', image: veevAzul3Design, name: 'VEEV azul design 3' },
  ],
  roxo: [
    { id: '1', image: veevRoxo1Design, name: 'VEEV roxo design 1' },
    { id: '2', image: veevRoxo2Design, name: 'VEEV roxo design 2' },
    { id: '3', image: veevRoxo3Design, name: 'VEEV roxo design 3' },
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
