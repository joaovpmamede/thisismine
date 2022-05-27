import type { NextPage } from 'next';
import { useContext, useRef } from 'react';
import Link from 'next/link';
import { jsPDF } from "jspdf";

import AppContext from "../context/appContext";
import styles from '../styles/Preview.module.css';
import Button from '../components/Button';
import { Icon1, Icon2, Icon3, Icon4, Icon5, Icon6, Icon7, Icon8, Icon9, Icon10, Icon11, Icon12, Icon13, Icon14, Icon15, Icon16, Icon17, Icon18, Icon19, Icon20, Icon21, Icon22, Icon23, Icon24, Icon25, Icon26, Icon27 } from '../components/Icons/icons';
import { Quote1, Quote2, Quote3, Quote4, Quote5, Quote6, Quote7, Quote8, Quote9, Quote10, Quote11, Quote12, Quote13, Quote14, Quote15, Quote16, Quote17, Quote18, Quote19, Quote20 } from '../components/Icons/quotes';


const Icons = [Icon1, Icon2, Icon3, Icon4, Icon5, Icon6, Icon7, Icon8, Icon9, Icon10, Icon11, Icon12, Icon13, Icon14, Icon15, Icon16, Icon17, Icon18, Icon19, Icon20, Icon21, Icon22, Icon23, Icon24, Icon25, Icon26, Icon27];
const iconNames = ['icon1', 'icon2', 'icon3', 'icon4', 'icon5', 'icon6', 'icon7', 'icon8', 'icon9', 'icon10',
  'icon11', 'icon12', 'icon13', 'icon14', 'icon15', 'icon16', 'icon17', 'icon18', 'icon19', 'icon20',
  'icon21', 'icon22', 'icon23', 'icon24', 'icon25', 'icon26', 'icon27'];
const Quotes = [Quote1, Quote2, Quote3, Quote4, Quote5, Quote6, Quote7, Quote8, Quote9, Quote10, Quote11, Quote12, Quote13, Quote14, Quote15, Quote16, Quote17, Quote18, Quote19, Quote20];
const quotesNames = ['quote1', 'quote2', 'quote3', 'quote4', 'quote5', 'quote6', 'quote7', 'quote8', 'quote9', 'quote10', 'quote11', 'quote12', 'quote13', 'quote14', 'quote15', 'quote16', 'quote17', 'quote18', 'quote19', 'quote20'];

const CurrentIcon = (props: { icon: string | null, color: string }) => {
  const { icon, color } = props;
  let SelectedIcon: any = null;

  iconNames.forEach((ic, index) => {
    if (ic === icon) {
      SelectedIcon = Icons[index];
    }
  });

  return <SelectedIcon color={color} />;
}

const CurrentQuote = (props: { quote: string | null, color: string }) => {
  const { quote, color } = props;
  let SelectedQuote: any = null;

  const rotatedQuotes = [0, 1, 6, 11, 13];
  let style;

  quotesNames.forEach((q, index) => {
    if (q === quote) {
      SelectedQuote = Quotes[index];
      console.log(rotatedQuotes.indexOf(index));
      if (rotatedQuotes.indexOf(index) >= 0) {
        style = { transform: 'rotate(-90deg)' };
      } else {
        style = { transform: 'rotate(0deg)' };
      }
    }
  });

  return <div style={style}><SelectedQuote color={color} /></div>;
}

const Preview: NextPage = () => {
  const { state } = useContext(AppContext);
  const { machine, type, image, icon, quote } = state;

  const rotationCanvas = useRef<HTMLCanvasElement>(null);

  const previewImage = 'preview_machine_' + machine;
  let previewWidth = 0;
  let proportion = 1;
  let previewHeight = 0;

  if (type === 'portrait') {
    previewWidth = 160;
    proportion = 400 / 740;
    previewHeight = Math.ceil(previewWidth * proportion);
  }

  let pdfSuffix;
  let currentColor = 'black';
  if (machine && machine >= 3) {
    currentColor = 'white';
    pdfSuffix = '_w';
  } else {
    currentColor = 'black';
    pdfSuffix = '_b';
  }

  function roundedImage(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number = 16) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  const createPDF = () => {
    if (image && rotationCanvas && rotationCanvas.current) {
      const img = new Image();
      img.src = image;
      const ctx = rotationCanvas.current.getContext('2d')!;
      ctx.save();
      rotationCanvas.current.height = 740;
      rotationCanvas.current.width = 400;
      roundedImage(ctx, 0, 0, 400, 740, 16);
      ctx.rotate(-90 * Math.PI / 180);
      ctx.translate(-740, 0);
      ctx.clip();
      ctx.drawImage(img, 0, 0);
      ctx.restore();

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "in",
        format: [1.5, 4.25]
      });
      doc.addImage(rotationCanvas.current.toDataURL("image/png", 100), "PNG", 0, 0, 1.5, 4.25);
      doc.save(String(Math.round(Date.now() / 1000)));
    }
  }

  return (
    <div className="container">
      <div className={styles.title_wrap}>
        <h1 className={styles.title}>
          Vê como ficou <br />
          a tua <span>personalização </span></h1>
      </div>

      <div className="btns">
        <Button dir="leftBtn" bgcolor="#fff" bordercolor="#75D0D1" color="#36333F">
          <Link href={`/${type ? type : '/'}`}>Voltar</Link>
        </Button>

        {type === 'portrait' && <Button dir="rightBtn" bgcolor="#36333F" bordercolor="#36333F" color="#75D0D1" onClick={() => createPDF()}>
          Imprimir
        </Button>}

        <span></span>
      </div>

      <div className={styles.image_wrap}>
        {/*eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.image} src={`/images/${previewImage}.png`} alt="Uniqos" />

        {type === 'portrait' && image &&
          <>
            {/*eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.portrait_preview} src={image} alt="Preview" width={previewWidth} height={previewHeight} />
            <canvas ref={rotationCanvas} className={styles.rotationCanvas}></canvas>
          </>
        }

        {type === 'icons' && <div className={styles.icon_preview}><CurrentIcon icon={icon} color={currentColor} /></div>}

        {type === 'quote' && <div className={styles.icon_preview}><CurrentQuote quote={quote} color={currentColor} /></div>}

      </div>

    </div >
  );
};

export default Preview;