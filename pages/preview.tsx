/*global window */

import type { NextPage } from 'next';
import { useContext, useEffect, useState } from 'react';
import Link from 'next/link';

import AppContext from "../context/appContext";
import styles from '../styles/Preview.module.css';
import Button from '../components/Button';
import {Icon1, Icon2, Icon3, Icon4, Icon5, Icon6, Icon7, Icon8, Icon9, Icon10} from '../components/Icons/icons';

const getWindowDimensions = () => {
  let window = global.window;

  const width = window.innerWidth
  const height = window.innerHeight
  return {
      width,
      height
  };
}

const Icons = [Icon1, Icon2, Icon3, Icon4, Icon5, Icon6, Icon7, Icon8, Icon9, Icon10];
const iconNames = ['icon1', 'icon2', 'icon3', 'icon4', 'icon5', 'icon6', 'icon7', 'icon8', 'icon9', 'icon10'];

const CurrentIcon = (props: { icon: string | null }) => {
  const { icon } = props;
  let SelectedIcon:JSX.Element | null = null;

  iconNames.forEach((ic, index) => {
    if (ic === icon) {
      SelectedIcon = Icons[index];
    }
  });

  console.log(SelectedIcon);
  
  return <SelectedIcon />;
}

const Preview: NextPage = () => {
  const {state} = useContext(AppContext);
  const { machine, type, image, icon } = state;
  const [windowDimensions, setWindowDimensions] = useState(getWindowDimensions());
  
  const previewImage = 'preview_machine_' + machine;
  let ctnWidth = 0;
  let ctnHeight = 0;
  let previewWidth = 0;
  let proportion = 1;
  let previewHeight = 0;

  if (windowDimensions && type === 'portrait') {
    
    ctnWidth = windowDimensions.width * 0.5;
    ctnHeight = ctnWidth / 825 * 677;
    previewWidth = 230;
    proportion = 125 / 450;
    previewHeight = previewWidth * proportion;
  }

  console.log(type);

  return (
    <div className="container">
      <div className={styles.title_wrap}>
        <h1 className={styles.title}>
          Vê como ficou <br />
          a tua <span>personalização </span></h1>
      </div>

      <div className="btns">
        <Button dir="leftBtn" bgcolor="#fff" bordercolor="#75D0D1" color="#36333F">
          <Link href={`/${type}`}>Voltar</Link>
        </Button>

        <Button dir="rightBtn" bgcolor="#36333F" bordercolor="#36333F" color="#75D0D1">
          <Link href={'/'}>Imprimir</Link>
        </Button>

        <span></span>
      </div>
      
      <div className={styles.image_wrap}>
        <img className={styles.image} src={`/images/${previewImage}.png`} alt="Uniqos" width={ctnWidth} height={ctnHeight} />

        {type === 'portrait' && 
          <img className={styles.portrait_preview} src={image} alt="Preview" width={previewWidth} height={previewHeight} />
        }

        {type === 'icons' && <div className={styles.icon_preview}><CurrentIcon icon={icon} /></div>}

      </div>
        
    </div>
  );
};

export default Preview;