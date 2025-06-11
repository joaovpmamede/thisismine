import type { NextPage } from 'next';
import { useState, useContext, useCallback, useEffect } from 'react';
import Link from 'next/link';

import AppContext from '../context/appContext';
import DispatchContext from '../context/dispatchContext';
import { Face } from '../components/Icons/face';
import { Quote } from '../components/Icons/quote';
import { Life } from '../components/Icons/life';
import styles from '../styles/Type.module.css';
import Button from '../components/Button';

const Type: NextPage = () => {
  const {
    state: { type, machine, color },
  } = useContext<AppContext>(AppContext);
  const dispatch = useContext(DispatchContext);
  const [selected, setSelected] = useState<AppContext['state']['type']>(type);

  const handleTypeSelection = useCallback(
    async (e: any, type: string) => {
      e.preventDefault();
      if (type === 'portrait') {
        const constraints = {
          video: true,
          audio: false,
        };
        try {
          await navigator.mediaDevices.getUserMedia(constraints);
        } catch (err) {
          alert('Por favor dê permissões para usar a câmera');
          return;
        }
      }
      setSelected(type);
      dispatch({ type: 'update', key: 'type', value: type });
    },
    [setSelected, dispatch]
  );

  useEffect(() => {
    dispatch({ type: 'update', key: 'icon', value: null });
    dispatch({ type: 'update', key: 'quote', value: null });
  }, []);

  return (
    <div>
      <div className="selection-container">
        <h3 className="selection-title">
          Escolhe
          <br /> o teu tipo de personalização
        </h3>
        <div className="selection">
          <ul className="selection-grid">
            {/* {machine && machine !== 'one' && (
              <li className={`selection-item ${styles.item} ${selected === 'portrait' ? 'selection-selected' : '' }`} onClick={(e) => handleTypeSelection(e,'portrait')}>
                <Face classes={styles.item_svg} fill={`${selected === 'portrait' ? '#fff' : '#2F2F30' }`} />
                <h3 className={styles.item_title} style={{color: `${selected === 'portrait' ? '#fff' : '#2F2F30' }`}}>portrait</h3>
                <p className={styles.item_content} style={{color: `${selected === 'portrait' ? '#fff' : '#2F2F30' }`}}>Tira uma foto para a tua máquina</p>
              </li>
            )} */}
            <li
              className={`selection-item ${styles.item} ${
                selected === 'icons' ? 'selection-selected' : ''
              }`}
              onClick={(e) => handleTypeSelection(e, 'icons')}
            >
              <Life
                classes={styles.item_svg}
                fill={selected === 'icons' ? '#fff' : '#2F2F30'}
              />
              <h3
                className={styles.item_title}
                style={{
                  color: `${selected === 'icons' ? '#fff' : '#2F2F30'}`,
                }}
              >
                Life icon
              </h3>
              <p
                className={styles.item_content}
                style={{
                  color: `${selected === 'icons' ? '#fff' : '#2F2F30'}`,
                }}
              >
                Escolhe o icon com que mais te identificas
              </p>
            </li>
            <li
              style={machine && machine !== 'one' ? {} : { gridColumnStart: 2 }}
              className={`selection-item ${styles.item} ${
                selected === 'quote' ? 'selection-selected' : ''
              }`}
              onClick={(e) => handleTypeSelection(e, 'quote')}
            >
              <Quote
                classes={styles.item_svg}
                fill={`${selected === 'quote' ? '#fff' : '#2F2F30'}`}
              />
              <h3
                className={styles.item_title}
                style={{
                  color: `${selected === 'quote' ? '#fff' : '#2F2F30'}`,
                }}
              >
                Quote
              </h3>
              <p
                className={styles.item_content}
                style={{
                  color: `${selected === 'quote' ? '#fff' : '#2F2F30'}`,
                }}
              >
                Escolhe a tua quote favorita e aplica
              </p>
            </li>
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
              <Link href={`/${selected}`}>Avançar</Link>
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default Type;
