import { useEffect, useState } from 'react';
import type { NextPage } from 'next';
import Link from 'next/link';
import styles from '../styles/Intro.module.css';

import Button from '../components/Button'

const Home: NextPage = () => {
  const [homeContent, setHomeContent] = useState<any>([]);

  useEffect(() => {
    async function loadPosts() {
      const response = await fetch(`${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp-json/uniqos/v1/home`);
      if(!response.ok) {
        return;
      }

      const homeContent = await response.json();
      setHomeContent(homeContent);
    }

    loadPosts();
  }, []);
  const {intro, image } = homeContent;

  return (
    <div className={styles.container}>
      <div>
        <div
          className={styles.title}
          dangerouslySetInnerHTML={{__html: intro}}
        />
        <Button bgcolor="#36333F" dir="rightBtn">
          <Link href={'/machine'}>Avançar</Link>
        </Button>
      </div>

      {/*eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.image} src={image} alt="Uniqos" />
    </div>
  );
};

export default Home;
