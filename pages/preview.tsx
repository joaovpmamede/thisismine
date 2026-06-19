import type { NextPage } from 'next';
import { useContext, useEffect, useReducer, useRef, useState } from 'react';
import Link from 'next/link';

import AppContext from "../context/appContext";
import styles from '../styles/Preview.module.css';
import Button from '../components/Button';
import veevAzul1Design from '../assets/images/veev-azul-1-design.png';
import veevAzul2Design from '../assets/images/veev-azul-2-design.png';
import veevAzul3Design from '../assets/images/veev-azul-3-design.png';
import veevRoxo1Design from '../assets/images/veev-roxo-1-design.png';
import veevRoxo2Design from '../assets/images/veev-roxo-2-design.png';
import veevRoxo3Design from '../assets/images/veev-roxo-3-design.png';

type State = {
  showBtn: boolean;
  actionLabel: string;
  action: boolean;
  successMsg: string;
  errorMsg: string;
}

enum ActionKind {
  READY = 'READY',
  SAVING = 'SAVING',
  SAVED = 'SAVED',
  ERROR = 'ERROR',
  ERROR_EMAIL = 'ERROR_EMAIL',
}

type Action = {
  type: ActionKind;
  imagePath?: string;
}

const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case ActionKind.READY:
      return {
        ...state,
        showBtn: true,
        actionLabel: 'Salvar Imagem',
        action: true,
        successMsg: '',
        errorMsg: ''
      }
    case ActionKind.SAVING:
      return {
        ...state,
        showBtn: true,
        actionLabel: 'A Salvar...',
        action: false,
        successMsg: '',
        errorMsg: ''
      }
    case ActionKind.SAVED:
      return {
        ...state,
        showBtn: false,
        actionLabel: '',
        action: false,
        successMsg: 'Imagem guardada com sucesso!',
        errorMsg: ''
      }
    case ActionKind.ERROR:
      return {
        ...state,
        showBtn: false,
        actionLabel: '',
        action: false,
        successMsg: '',
        errorMsg: 'Erro ao salvar a imagem. Tente novamente.'
      }
    case ActionKind.ERROR_EMAIL:
      return {
        ...state,
        showBtn: false,
        actionLabel: '',
        action: false,
        successMsg: '',
        errorMsg: `Erro ao enviar a imagem. Verifique a imagem gerada neste <a href="${action.imagePath}" target="_blank" style="color: #75D0D1;">link</a>.`
      }
  }
}

const initialState = {
  showBtn: true,
  actionLabel: 'Salvar Imagem',
  action: true,
  successMsg: '',
  errorMsg: '',
}

const designPreviews = {
  azul: {
    '1': veevAzul1Design,
    '2': veevAzul2Design,
    '3': veevAzul3Design,
  },
  roxo: {
    '1': veevRoxo1Design,
    '2': veevRoxo2Design,
    '3': veevRoxo3Design,
  },
};

const Preview: NextPage = () => {
  const { state } = useContext(AppContext);
  const [{ showBtn, actionLabel, action, successMsg, errorMsg }, dispatch] = useReducer(reducer, initialState);
  const { machine, color, type, image, icon, quote, design, rotation, loggedUser, currentEvent } = state;

  const rotationCanvas = useRef<HTMLCanvasElement>(null);
  const [buttonState, setButtonState] = useState<boolean | string>(false);
  const [preview, setPreview] = useState<string>();

  const previewImage = `preview_${machine}_${color}`;
  let previewWidth = 0;
  let previewHeight = 0;
  // let preview = '';

  if (type === 'portrait') {
    previewWidth = 90;
    previewHeight = 123;
  }
  useEffect(() => {
    const id = type === 'quote' ? quote : icon;
    async function loadPosts() {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp-json/uniqos/v1/preview/?machine=${machine}&color=${color}&id=${id}`
      );
      if(!response.ok) {
        return;
      }

      const preview = await response.json();
      setPreview(preview);
    }

    if (type !== 'portrait' && type !== 'design') {
      loadPosts();
    }
  }, []);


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

  const showError = (type: ActionKind = ActionKind.ERROR, imagePath: string = '') => {
    dispatch({ type: ActionKind[type], imagePath });
    if (type !== ActionKind.ERROR_EMAIL) {
      setTimeout(() => {
        dispatch({ type: ActionKind.READY })
      }, 3000);
    }
  }

  const saveImage = () => {
    if (image && rotationCanvas && rotationCanvas.current) {
      dispatch({ type: ActionKind.SAVING })
      const img = new Image();
      img.src = image;
      const ctx = rotationCanvas.current.getContext('2d')!;
      ctx.save();
      rotationCanvas.current.height = 410;
      rotationCanvas.current.width = 300;
      roundedImage(ctx, 0, 0, rotationCanvas.current.width, rotationCanvas.current.height, 16);
      //ctx.rotate(-90 * Math.PI / 180);
      //ctx.translate(-300, 0);
      ctx.clip();
      ctx.drawImage(img, 0, 0);
      ctx.restore();

      // Convert image to file (by default a PNG) so we can upload and save it on Dropbox
      rotationCanvas.current.toBlob(async function (blob: any) {
        try {
          const date = new Date();
          const filename = encodeURIComponent(`${date.toISOString()}.jpeg`);
          // Get the pre signed url for S3 upload
          const res = await fetch(`/api/upload-url?file=${filename}`);
          const { url, fields } = await res.json();
          const formData = new FormData();
          Object.entries({ ...fields, file: blob }).forEach(([key, value]: [string, any]) => {
            formData.append(key, value);
          });
          // Upload to S3
          const upload = await fetch(url, {
            method: 'POST',
            body: formData,
          });
          if (upload.ok) {
            const response = await fetch(`${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp-json/uniqos/v1/vote`, {
              method: 'POST',
              headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                id: 'photo',
                event: currentEvent,
              }),
            });
            if(!response.ok) {
              return;
            }

            const url = `${upload.url}/${filename}`;
            // Send image url to email sender
            const email = await fetch(`/api/email?user=${loggedUser}&fileUrl=${url}&filename=${filename}`);
            // Upload was ok but the email didn't go through, so show a button to open the generated image on a new tab
            if (!email.ok) {
              showError(ActionKind.ERROR_EMAIL, url);
            } else {
              dispatch({ type: ActionKind.SAVED });
            }
          } else {
            showError();
          }
        } catch (err) {
          showError();
        }
      }, 'image/jpeg');
    }
  }

  const saveImageVote = async () => {
    setButtonState('processing');
    const id = type === 'design' ? `${machine}-${color}-design-${design}` : type === 'quote' ? quote : icon;

    const response = await fetch(`${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp-json/uniqos/v1/vote`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id,
        event: currentEvent,
      }),
    });
    if(!response.ok) {
      return;
    }

    const saved = await response.json();
    
    if( saved ) {
      setButtonState('success');
      dispatch({ type: ActionKind.SAVED });
    } else {
      setButtonState('fail');
    }
  }
  const portrait_preview = `portrait_preview_${machine}`;
  const designPreview =
    color === 'azul' || color === 'roxo'
      ? designPreviews[color][design as '1' | '2' | '3']
      : null;

  return (
    <div className="container">
      <div className='selection-container'>
        <h1 className={styles.title}>Aqui <br />está a tua <br /><span>personalização </span></h1>

        <div className={styles.image_wrap}>
          {type === 'portrait' && image &&
            <>
              {/*eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.image} src={`/images/${previewImage}.png`} alt="Uniqos" />

              {/*eslint-disable-next-line @next/next/no-img-element */}
              <img className={`${portrait_preview} ${rotation ? styles.rotationCanvasRot : ''}`} src={image} alt="Preview" width={previewWidth} height={previewHeight} />
              <canvas ref={rotationCanvas} className={styles.rotationCanvas}></canvas>
            </>
          }

          {(type === 'quote' || type === 'icons') &&
            /*eslint-disable-next-line @next/next/no-img-element */
            <img className={styles.quotes_preview} src={preview} alt="Preview" />
          }

          {type === 'design' && designPreview &&
            /*eslint-disable-next-line @next/next/no-img-element */
            <img className={styles.quotes_preview} src={designPreview.src} alt="Preview" />
          }
        </div>
      </div>

      <footer className="footer">
        <div className="footer__btns">
          <Button dir="leftBtn">
            {successMsg ? <Link href={`/`}>Voltar</Link> : <Link href={`/${type ? type : '/'}`}>Voltar</Link>}
          </Button>

          {type === 'portrait' && showBtn ?
            <Button dir="rightBtn" bgcolor="#36333F" onClick={() => action ? saveImage() : {}}>
              {actionLabel}
            </Button>
            : 
              buttonState === 'processing' ? 
                <Button dir="rightBtn" bgcolor="#36333F">
                  A submeter...
                </Button> 
              : buttonState === 'fail' ? 
                <Button dir="rightBtn" bgcolor="#36333F" onClick={() => saveImageVote()}>
                  Tenta de novo
                </Button> 
                : buttonState === 'success' || !showBtn ? 
                    null 
                  :
                    <Button dir="rightBtn" bgcolor="#36333F" onClick={() => saveImageVote()}>
                      Submeter
                    </Button>
          }

        </div>
        {successMsg ? <p>{successMsg}</p> : null}
        {errorMsg ? <p dangerouslySetInnerHTML={{ __html: errorMsg }} /> : null}
      </footer>
    </div >
  );
};

export default Preview;
