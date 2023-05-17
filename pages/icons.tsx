import type { NextPage } from 'next';
import { useState, useContext, useCallback } from 'react';
import Link from 'next/link';

import AppContext from "../context/appContext";
import DispatchContext from "../context/dispatchContext";
import Button from '../components/Button';
import IconsArr from '../components/Icons/icons';


const Icons: NextPage = () => {
  const { state } = useContext(AppContext);
  const { icon } = state;
  const dispatch = useContext(DispatchContext);
  const totalPages = Math.floor((IconsArr.length - 1) / 10);
  const [selected, setSelected] = useState<AppContext['state']['icon']>(icon);

  const handleIconSelection = useCallback((e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, selectedIcon: string) => {
    e.preventDefault();
    setSelected(selectedIcon);
    dispatch({ type: "update", key: 'icon', value: selectedIcon });
  }, [dispatch, setSelected]);

  const [currentPage, setCurrentPage] = useState<number>(0);

  const handleDown = useCallback((e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    if (totalPages <= 0) return false;

    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    } else {
      return false;
    }

  }, [currentPage, setCurrentPage, totalPages]);

  const handleUp = useCallback((e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    if (totalPages <= 0) return false;
  
      if (currentPage > 0) {
        setCurrentPage(currentPage - 1);
      } else {
        return false;
      }
  }, [currentPage, setCurrentPage, totalPages]);

  return (
    <div className="container select-container">
      <div className="select-grid_wrap">
        <ul className="select-grid" style={{ transform: `translateY(${-1 * currentPage * 438}px)` }}>
          {IconsArr.map((ic, index) => {
            const CurrentIcon = IconsArr[index];
            const isSelected = selected === 'icon' + (index + 1);
            return (
              <a key={`icon${index}`} className={`select-item ${isSelected ? 'selected' : ''}`} onClick={(e) => handleIconSelection(e, 'icon_' + (index + 1))}>
                <CurrentIcon color={`${isSelected ? 'white' : 'black'}`} />
              </a>
            );
          })}
        </ul>
      </div>
      <footer className="footer">
        <div className="footer__btns">
          <Button dir="leftBtn" bgcolor="#929096">
            <Link href={'/type'}>Voltar</Link>
          </Button>

          {!icon && <Button dir="rightBtn" bgcolor="#929096">
            <p>Avançar</p>
          </Button>}
          {icon && <Button dir="rightBtn" bgcolor="#36333F">
            <Link href={'/preview'}>Avançar</Link>
          </Button>}
        </div>

        {totalPages > 0 && 
          <div className="scrollers">
            <a className="scroll_arrow" onClick={(e) => handleUp(e)}>
              <svg enableBackground="new 0 0 66 36" height="36" width="66" viewBox="0 0 66 36" xmlns="http://www.w3.org/2000/svg">
                <path fill={`${currentPage > 0 ? '#36333F' : '#929096'}`} d="m62.6 36h-59c-.7 0-1.3-.2-1.9-.6s-1-.9-1.3-1.5-.3-1.3-.2-2 .5-1.3.9-1.7l29.6-29.2c.3-.3.7-.6 1.1-.7.4-.2.8-.3 1.3-.3.4 0 .9.1 1.3.3s.8.4 1.1.7l29.5 29.3c.5.5.8 1.1.9 1.7.1.7.1 1.3-.2 1.9s-.7 1.1-1.2 1.5c-.6.4-1.2.6-1.9.6z"/>
              </svg>
            </a>
            <a className="scroll_arrow" onClick={(e) => handleDown(e)}>
              <svg enableBackground="new 0 0 66 36" height="36" width="66" viewBox="0 0 66 36" xmlns="http://www.w3.org/2000/svg">
                <path fill={`${currentPage + 1 < totalPages ? '#929096' : '#36333F'}`} d="m3.5 0h59c.7 0 1.3.2 1.9.6s1 .9 1.3 1.5.3 1.3.2 2-.5 1.3-.9 1.7l-29.5 29.2c-.3.3-.7.6-1.1.7-.4.2-.9.3-1.3.3s-.9-.1-1.3-.3-.8-.4-1.2-.7l-29.5-29.2c-.4-.5-.7-1.1-.9-1.8-.1-.6 0-1.3.2-1.9.3-.6.7-1.1 1.3-1.5.5-.4 1.2-.6 1.8-.6z"/>
              </svg>
            </a>
          </div>
        }
      </footer>

    </div>
  );
};

export default Icons;