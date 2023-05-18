import { useState, useContext, useCallback, useRef, forwardRef } from 'react';
import Link from 'next/link';

import AppContext from "../context/appContext";
import Button from '../components/Button';
import QuotesArr from '../components/Icons/quotes';
import styles from '../styles/Voting.module.css';

interface Selected {
  [key: string]: boolean;
}

// const Icons: NextPage = () => {
const ScrollableComponent: React.ForwardRefRenderFunction<HTMLDivElement> = (props, ref) => {
  const { state } = useContext(AppContext);
  const { icon } = state;
  const totalPages = Math.floor((QuotesArr.length - 1) / 3);
  const scrollContainerRef = useRef<HTMLLIElement>(null);

  const [currentPage, setCurrentPage] = useState<number>(0);
  const [selected, setSelected] = useState<Selected>({});

  const handleCheckboxChange = (event: any) => {
    const checkboxId: string = event.target.id;
    const isChecked = event.target.checked;

    if (isChecked && Object.keys(selected).length >= 3) {
      // limit reached, prevent checkbox from being selected
      event.preventDefault();
      return;
    }

    if (isChecked) {
      // add checkbox to selected state
      setSelected({ ...selected, [checkboxId]: true });
    } else {
      // remove checkbox from selected state
      const { [checkboxId]: omit, ...rest } = selected;
      setSelected(rest);
    }
  };

  const handleDown = useCallback((e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    if (totalPages <= 0) return false;

    if (currentPage < totalPages ) {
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
    <div>
      <div className='selection-container'>
        <div className={styles.copy}>
          <p>A tua opinião importa</p>
          <h3 className={styles.title}>Escolhe os <span>3</span> <br/>que gostas mais</h3>
        </div>
        <div className={styles.grid_wrap}>
          <ul className={styles.grid} style={{ transform: `translateY(-${scrollContainerRef.current ? currentPage * scrollContainerRef.current.clientHeight : 0}px)` }}>
            {QuotesArr.map((ic, index) => {
              const CurrentIcon = QuotesArr[index];
              const quote = `icon${index}`
              const isSelected = Object.keys(selected).length > 0 ? selected[quote] : false;

              return (
                // @ts-ignore
                <li key={quote} ref={scrollContainerRef}>
                  <input 
                    type='checkbox'
                    id={quote}
                    value={quote} 
                    className={styles.checkbox}
                    onChange={handleCheckboxChange}
                    checked={isSelected || false}
                  />
                  <label htmlFor={quote} className={`select-item ${styles.label}`}>
                    <CurrentIcon color={isSelected ? 'white' : 'black'} />
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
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
            <Link href={'/message'}>Avançar</Link>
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
                <path fill={`${currentPage < totalPages ? '#36333F' : '#929096'}`} d="m3.5 0h59c.7 0 1.3.2 1.9.6s1 .9 1.3 1.5.3 1.3.2 2-.5 1.3-.9 1.7l-29.5 29.2c-.3.3-.7.6-1.1.7-.4.2-.9.3-1.3.3s-.9-.1-1.3-.3-.8-.4-1.2-.7l-29.5-29.2c-.4-.5-.7-1.1-.9-1.8-.1-.6 0-1.3.2-1.9.3-.6.7-1.1 1.3-1.5.5-.4 1.2-.6 1.8-.6z"/>
              </svg>
            </a>
          </div>
        }
      </footer>

    </div>
  );
};

const Icons = forwardRef<HTMLDivElement>(ScrollableComponent);
export default Icons;