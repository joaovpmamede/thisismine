import type { NextPage } from 'next';
import { useState, useContext,useCallback } from 'react';
import Link from 'next/link';

import AppContext from "../context/appContext";
import DispatchContext from "../context/dispatchContext";
import {Face} from '../components/Icons/face';
import {Quote} from '../components/Icons/quote';
import {Life} from '../components/Icons/life';
import styles from '../styles/Type.module.css';
import Button from '../components/Button'

const Type: NextPage = () => {
  const {state: { type, machine, color }} = useContext<AppContext>(AppContext);
  const dispatch = useContext(DispatchContext);
  const [selected, setSelected] = useState<AppContext['state']['type']>(type);

  const handleTypeSelection = useCallback(async (e: any, type: string) => {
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
    dispatch({ type: "update", key: 'type', value: type });
  }, [setSelected, dispatch]);

  return (
    <div className="container">
      <h3 className="title">Escolhe o teu tipo de personalização</h3>
      <div className={styles.grid}>
        {machine && machine > 1 && (
          <a href="#" className={`${styles.item} ${selected==='portrait' ? styles.selected:''}`} onClick={(e) => handleTypeSelection(e,'portrait')}>
            <Face />
            <h3 className={styles.item_title}>portrait</h3>
            <p className={styles.item_content}>Tira uma foto</p>
          </a>
        )}
        {machine && machine > 1 && (
          <a href="#" className={`${styles.item} ${selected==='icons' ? styles.selected:''}`} onClick={(e) => handleTypeSelection(e,'icons')}>
            <Life />
            <h3 className={styles.item_title}>Life icon</h3>
            <p className={styles.item_content}>Escolhe o icon com que mais te identificas</p>
          </a>
        )}
        <a href="#" style={machine && machine > 1 ? {} : { gridColumnStart: 2 }} className={`${styles.item} ${selected==='quote' ? styles.selected:''}`} onClick={(e) => handleTypeSelection(e,'quote')}>
          <Quote />
          <h3 className={styles.item_title}>Quote</h3>
          <p className={styles.item_content}>Escolhe a tua quote favorita e aplica</p>
        </a>

      </div>
      <div className="btns">
        <Button dir="leftBtn" bgcolor="#fff" bordercolor="#75D0D1" color="#36333F">
          <Link href={'/color'}>Voltar</Link>
        </Button>

        {selected && <Button dir="rightBtn" bgcolor="#36333F" bordercolor="#36333F" color="#75D0D1">
          <Link href={`/${selected}`}>Avançar</Link>
        </Button>}

        <span></span>
      </div>
        
    </div>
  );
};

export default Type;
