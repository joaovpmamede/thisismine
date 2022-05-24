import type { NextPage } from 'next';
import { useState, useContext, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import AppContext from "../context/appContext";
import DispatchContext from "../context/dispatchContext";
import styles from '../styles/SelectMachine.module.css';
import Button from '../components/Button'

const Machine: NextPage = () => {
  const { state } = useContext(AppContext);
  const dispatch = useContext(DispatchContext);
  const { machine } = state;

  const [selected, setSelected] = useState<AppContext['state']['machine']>(machine);
  const images = ['white', 'gold', 'black', 'blue'];

  const handleMachineSelection = useCallback((e: any, index: number) => {
    e.preventDefault();
    setSelected(index);
    dispatch({ type: "update", key: 'machine', value: index });
  }, [dispatch, setSelected]);

  console.log('machine', machine);

  return (
    <div className="container">
      <h3 className={styles.title}>Escolhe a tua máquina</h3>
      <div className={styles.grid}>
        {
          images.map((image, index) => {
            const s = selected === index ? true : false;

            return (
              <a href="#" className={`${styles.item} ${selected === index + 1 ? styles.selected : ''}`} key={`machine${index}`} onClick={(e) => handleMachineSelection(e, index + 1)}>
                <Image layout="intrinsic" src={`/images/machine_${image}.png`} width="214" height="337" alt={image} />
              </a>
            )
          })}
      </div>
      <div className="btns">
        <Button dir="leftBtn" bgcolor="#fff" bordercolor="#75D0D1" color="#36333F">
          <Link href={'/'}>Voltar</Link>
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
