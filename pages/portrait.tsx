/* global navigator */

import type { NextPage } from 'next';
import { useState, useRef, useEffect, useCallback, useContext } from 'react';
import Link from 'next/link';

import DispatchContext from "../context/dispatchContext";
import styles from '../styles/Portrait.module.css';
import Button from '../components/Button';
import { TakePhoto } from '../components/Icons/takePhoto';
import { ToggleCamera } from '../components/Icons/toggleCamera';

type mediaDevice = {
  kind: string;
  deviceId: MediaTrackConstraintSet["deviceId"];
};

type md = string[];

const applyThreshold = (sourceImageData: ImageData, threshold: number) => {
  const src = sourceImageData.data;

  for (let i = 0; i < src.length; i += 4) {
    const r = src[i];
    const g = src[i + 1];
    const b = src[i + 2];
    const v = 0.2126 * r + 0.7152 * g + 0.0722 * b >= threshold ? 255 : 0;
    src[i] = src[i + 1] = src[i + 2] = v;
  }

  return sourceImageData;
}


const Portrait: NextPage = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const photoRef = useRef<HTMLCanvasElement>(null);

  const dispatch = useContext(DispatchContext);

  const [photo, setPhoto] = useState<string | boolean>(false);
  const [cameras, setCameras] = useState<any[]>([]);
  const [currentCamera, setCurrentCamera] = useState<string>('');
  const [currentStream, setSurrentStream] = useState<MediaStream | null>(null);
  const [threshold, setThreshold] = useState<number>(64);

  const getVideo = useCallback(() => {
    if (currentCamera) {

      navigator.mediaDevices
        .getUserMedia({
          audio: false, video: { deviceId: { exact: currentCamera }, facingMode: 'envinroment', width: 1280, height: 720 }
        })
        .then(stream => {
          setSurrentStream(stream);
          if (videoRef.current) {
            let video = videoRef.current;
            video.srcObject = stream;
            video.play();
          }
        })
        .catch(err => {
          console.error("error:", err);
        });
    }

  }, [videoRef, currentCamera]);

  const getDevices = (mediaDevices: any[]) => {
    mediaDevices.forEach((mediaDevice: mediaDevice) => {
      if (mediaDevice.kind === 'videoinput') {
        setCameras([...cameras, mediaDevice.deviceId]);
      }
    });
  }

  const takePhoto = () => {
    if (photoRef.current && videoRef.current) {
      let video = videoRef.current;
      let photo = photoRef.current;
      let ctx = photo.getContext("2d");

      if (ctx) {
        //create canvas from video src
        const width = 944;
        const height = 333;
        photo.width = width;
        photo.height = height;
        ctx!.drawImage(video, 0, -0.5 * (544 - 333), 944, 544);

        //read canvas and apply filter
        const sourceImageData = ctx.getImageData(0, 0, 944, 333);
        const outputImageData = applyThreshold(sourceImageData, threshold);
        ctx.putImageData(outputImageData, 0, 0);
        setPhoto(true);
        dispatch({ type: 'update', key: 'image', value: photoRef.current.toDataURL() })
      }
    }
  };

  const saveThreshold = (e: React.ChangeEvent<HTMLInputElement>) => {
    setThreshold(parseInt(e.currentTarget.value, 10));
  }

  const rejectPhoto = useCallback(() => {
    setPhoto(false);
  }, [setPhoto]);

  const toggleCamera = () => {
    if (cameras.length <= 1) {
      return;
    } else {
      stopMediaTracks();
      const otherCamera = cameras.filter(camera => camera !== currentCamera);
      setCurrentCamera(otherCamera[0]);
    }
  }

  const stopMediaTracks = () => {
    if (currentStream) {
      currentStream.getTracks().forEach(track => {
        track.stop();
      });
    }
  }

  useEffect(() => {
    navigator.mediaDevices.enumerateDevices().then(getDevices);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (cameras) {
      if (!currentCamera) {
        setCurrentCamera(cameras[0]);
        getVideo();
      } else {
        getVideo();
      }
    }
  }, [cameras, currentCamera, setCurrentCamera, getVideo]);

  return (
    <div className="container">

      <div className={styles.canvas_wrap}>
        <div className={styles.mask}>
          <>
            <video className={`${styles.video} ${photo ? styles.hidden : ''}`} ref={videoRef} style={{ width: '944px', height: '554px' }} />
            <canvas className={`${!photo ? styles.hidden : ''}`} ref={photoRef} />
          </>
        </div>
      </div>

      <div className="btns" style={{ paddingTop: photo ? '86px' : 0 }}>
        {photo ?
          <Button dir="leftBtn" bgcolor="#fff" bordercolor="#75D0D1" color="#36333F" onClick={() => rejectPhoto()}>Nova Foto</Button> :
          <Button dir="leftBtn" bgcolor="#fff" bordercolor="#75D0D1" color="#36333F">
            <Link href={'/type'}>Voltar</Link>
          </Button>
        }

        {photo ?
          <Button dir="rightBtn" bgcolor="#36333F" bordercolor="#36333F" color="#75D0D1">
            <Link href={'/preview'}>Avançar</Link>
          </Button>
          :
          <div className="btn">
            <TakePhoto onClick={() => takePhoto()}></TakePhoto>
          </div>
        }

        <div className={styles.test}>
          <button onClick={() => toggleCamera()}>
            <ToggleCamera />
          </button>
          <label>For testing purposes: insert threshold</label>
          <input type="number" onChange={(e) => saveThreshold(e)} defaultValue="64" />
        </div>
        <span></span>
      </div>
    </div>
  );
};

export default Portrait;