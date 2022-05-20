import type { NextPage } from 'next';
import { useContext } from 'react';
import Link from 'next/link';

import AppContext from "../context/appContext";
import styles from '../styles/SelectIcons.module.css';
import Button from '../components/Button';


const Quote: NextPage = () => {
  return (
    <div className={`container ${styles.container}`}>      
      <div className="btns">
        <Button dir="leftBtn" bgcolor="#fff" bordercolor="#75D0D1" color="#36333F">
          <Link href={'/type'}>Voltar</Link>
        </Button>
      </div>
        
    </div>
  );
};

export default Quote;
