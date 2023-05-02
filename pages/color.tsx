import type { NextPage } from 'next';
import { useState, useContext, useCallback } from 'react';
import Link from 'next/link';

import AppContext from "../context/appContext";
import DispatchContext from "../context/dispatchContext";
import styles from '../styles/SelectColors.module.css';
import Button from '../components/Button'

const Machine: NextPage = () => {
  const { state } = useContext(AppContext);
  const dispatch = useContext(DispatchContext);
  const { machine } = state;

  const [selected, setSelected] = useState<AppContext['state']['machine']>(machine);
  const colors = ['#008000', '#f44336', '#03a9f4', '#d2aa1a'];

  const handleColorSelection = useCallback((e: any, index: number) => {
    e.preventDefault();
    setSelected(index);
    dispatch({ type: "update", key: 'color', value: index });
  }, [dispatch, setSelected]);

  return (
    <div className="container">
      <h3 className="title">Escolhe a cor da tua máquina</h3>
      <div className={styles.grid}>
        {
          colors.map((color, index) => {
            const s = selected === index ? true : false;

            return (
              <a href="#" className={styles.item} style={{borderColor: color, backgroundColor: `${selected === index + 1 ? color : ''}`}} key={`machine${index}`} onClick={(e) => handleColorSelection(e, index + 1)}>
              </a>
            )
          })}
      </div>
      <div className="btns">
        <Button dir="leftBtn" bgcolor="#fff" bordercolor="#75D0D1" color="#36333F">
          <Link href={'/machine'}>Voltar</Link>
        </Button>

        {machine && <Button dir="rightBtn" bgcolor="#36333F" bordercolor="#36333F" color="#75D0D1">
          <Link href={'/type'}>Avançar</Link>
        </Button>}

        <span></span>
      </div>

    </div>
  );
};

export default Machine;
