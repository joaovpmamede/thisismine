import type { NextPage } from 'next';
import Link from 'next/link';
import styles from '../styles/Intro.module.css';

import Button from '../components/Button'

const Home: NextPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.title_wrap}>
        <h1 className={styles.title}>
          Personaliza a tua máquina <br />
          e <span>torna-a única</span></h1>
        <Button color="#75D0D1" bgcolor="#36333F" dir="rightBtn">
          <Link href={'/machine'}>Avançar</Link>
        </Button>
      </div>

      {/*eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.image} src="/images/intro.png" alt="Uniqos" />

    </div>
  );
};

export default Home;
