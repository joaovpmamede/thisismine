import type { NextPage } from 'next';
import { useState, useContext, useCallback } from 'react';
import Link from 'next/link';

import AppContext from "../context/appContext";
import Button from '../components/Button';
import styles from '../styles/Voting.module.css';


const Message: NextPage = () => {
  const { state } = useContext(AppContext);
  console.log(state)

  return (
    <div>
      <div className={styles.container}>
        <div className={styles.copy} style={{paddingTop: '20px'}}>
          <p>A tua sugestão</p>
          <h3 className={styles.title}>Descreve o icon ou<br/> frase que<br/> gostarias de ter<br/> no teu iQOS</h3>
        </div>
        <div className={styles.grid_wrap}>
          <form action="" className={styles.form}>
            <textarea className={styles.textarea} name="" id="" rows={10} placeholder='Texto'></textarea>
            <div className={styles.button}>
              <Button dir="leftBtn" bgcolor="#36333F">
                <p>Submeter</p>
              </Button>
            </div>
          </form>
        </div>
      </div>
      <footer className="footer">
        <div className="footer__btns">
          <Button dir="leftBtn" bgcolor="#929096">
            <Link href={'/'}>Voltar</Link>
          </Button>
        </div>
      </footer>

    </div>
  );
};

export default Message;