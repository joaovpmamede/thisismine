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
  const {state: { type }} = useContext<AppContext>(AppContext);
  const dispatch = useContext(DispatchContext);
  const [selected, setSelected] = useState<AppContext['state']['type']>(type);

  const handleTypeSelection = useCallback((e: any, type: string) => {
    e.preventDefault();
    setSelected(type);
    dispatch({ type: "update", key: 'type', value: type });
  }, [setSelected, dispatch]);

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Escolhe o teu tipo de personalização</h3>
      <div className={styles.grid}>
        <a href="#" className={`${styles.item} ${selected==='face' ? styles.selected:''}`} onClick={(e) => handleTypeSelection(e,'face')}>
          <Face />
          <h3 className={styles.item_title}>portrait</h3>
          <p className={styles.item_content}>Tira uma foto</p>
        </a>
        <a href="#" className={`${styles.item} ${selected==='icon' ? styles.selected:''}`} onClick={(e) => handleTypeSelection(e,'icon')}>
          <Life />
          <h3 className={styles.item_title}>Life icon</h3>
          <p className={styles.item_content}>Escolhe o icon com que mais te identificas</p>
        </a>
        <a href="#" className={`${styles.item} ${selected==='quote' ? styles.selected:''}`} onClick={(e) => handleTypeSelection(e,'quote')}>
          <Quote />
          <h3 className={styles.item_title}>Quote</h3>
          <p className={styles.item_content}>Escolhe a tua quote favorita e aplica</p>
        </a>

      </div>
      <div className={styles.btns}>
        <Button dir="leftBtn" bgcolor="#fff" bordercolor="#75D0D1" color="#36333F">
          <Link href={'/machine'}>Voltar</Link>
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
