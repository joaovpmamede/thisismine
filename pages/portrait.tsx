/* global navigator */

import type { NextPage } from 'next';
import { useState, useRef, useEffect, useCallback, useContext } from 'react';
import Link from 'next/link';

import DispatchContext from "../context/dispatchContext";
import styles from '../styles/Portrait.module.css';
import Button from '../components/Button';
import { TakePhoto } from '../components/Icons/takePhoto';
import { ToggleCamera } from '../components/Icons/toggleCamera';
import { TabletRotation } from '../components/Icons/tabletRotation';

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
  const [currentCamera, setCurrentCamera] = useState<MediaDeviceInfo>();
  const [currentStream, setCurrentStream] = useState<MediaStream | null>(null);
  const [rotated, setRotated] = useState<boolean>(false);
  const [threshold, setThreshold] = useState<number>(64);

  const getVideo = useCallback(() => {
    if (currentCamera) {
      navigator.mediaDevices
        .getUserMedia({
          audio: false, video: { deviceId: { exact: currentCamera.deviceId }, width: 740, height: 410 }
        })
        .then(stream => {
          setCurrentStream(stream);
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
  }, [currentCamera]);

  const takePhoto = () => {
    if (photoRef.current && videoRef.current) {
      let video = videoRef.current;
      let photo = photoRef.current;
      let ctx = photo.getContext("2d");

      if (ctx) {
        //create canvas from video src
        const width = rotated ? 410 : 300;
        const height = rotated ? 300 : 410;
        photo.width = width;
        photo.height = height;
        ctx!.drawImage(video, rotated ? (710 - 300) * 0.5 : 0, 0, rotated ? 410 : 300, rotated ? 300 : 410, 0, 0, rotated ? 410 : 300, rotated ? 300 : 410);

        //read canvas and apply filter
        const sourceImageData = ctx.getImageData(0, 0, rotated ? 410 : 300, rotated ? 300 : 410);
        const outputImageData = applyThreshold(sourceImageData, threshold);
        ctx.putImageData(outputImageData, 0, 0);
        ctx.rotate(-90 * Math.PI / 180);
        setPhoto(true);
        dispatch({ type: 'update', key: 'image', value: photoRef.current.toDataURL() });
        console.log(photoRef.current.toDataURL());
      }
    }
  };

  const saveThreshold = (e: React.ChangeEvent<HTMLInputElement>) => {
    setThreshold(parseInt(e.currentTarget.value, 10));
  }

  const rejectPhoto = useCallback(() => {
    setPhoto(false);
  }, [setPhoto]);

  const stopMediaTracks = useCallback(() => {
    if (currentStream) {
      currentStream.getTracks().forEach(track => {
        track.stop();
      });
    }
  }, [currentStream]);

  const toggleCamera = useCallback(() => {
    stopMediaTracks();
    const otherCamera = cameras.filter(camera => camera !== currentCamera);
    setCurrentCamera(otherCamera[0]);
  }, [cameras, currentCamera, stopMediaTracks]);

  const rotateCamera = useCallback(() => {
    dispatch({ type: 'update', key: 'rotation', value: !rotated })
    setRotated(!rotated);
  }, [rotated, setRotated, dispatch]);

  useEffect(() => {
    const getDevices = (mediaDevices: MediaDeviceInfo[]) => {
      let cameras = mediaDevices.filter(mediaDevice => mediaDevice.kind === 'videoinput');
      if (cameras.length <= 2) {
        setCameras(cameras);
      }
      else {
        let front = cameras.find(x => x.label.match(/\bfront\b/));
        let back = cameras.filter(x => x.label.match(/\bback\b/) && x.label.match(/\b0\b/))
        if (!front || back.length != 1) {
          setCameras([cameras[0], cameras[cameras.length - 1]]);
        } else {
          setCameras([front, back[0]]);
        }
      }
    }
    navigator.mediaDevices.enumerateDevices().then(getDevices);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (cameras.length && !currentCamera) {
      setCurrentCamera(cameras[0]);
    }
  }, [cameras, currentCamera]);

  useEffect(() => {
    if (currentCamera) {
      getVideo();
    }
  }, [currentCamera, getVideo]);

  return (
    <>
      <div className="containerBig">

        <div className={styles.portraitGrid}>
          <div>
            <div className={styles.rotationSVG} onClick={() => rotateCamera()}>
              <TabletRotation />
            </div>
            <span className={styles.rotationHelper}>Roda para uma <br />melhor fotografia</span>
          </div>
          <div className={styles.canvas_wrap}>
            <div className={styles.mask}>
              <video className={`${styles.video} ${rotated ? styles.rotated : ''} ${photo ? styles.hidden : ''}`} ref={videoRef} style={{ width: '740px', height: '410px' }} />
              <canvas className={`${!photo ? styles.hidden : ''} ${rotated ? styles.rotatedCanvas : ''}`} ref={photoRef} />
            </div>
          </div>
          <div>
            <div className={styles.filterWrap}>
              <div className={styles.filterLabel}>filtro</div>
              <input className={styles.filterInput} type="number" onChange={(e) => saveThreshold(e)} defaultValue="64" />
            </div>
          </div>
        </div>
      </div >
      <div className="container">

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

          <div className={styles.togglerWrapper}>
            {cameras.length > 1 ?
              <button className={styles.toggler} onClick={toggleCamera}>
                <ToggleCamera />
              </button>
              : null}
          </div>
        </div>
      </div>
    </>
  );
};

export default Portrait;