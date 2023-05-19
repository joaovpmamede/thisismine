import { useState, useContext, useCallback, useRef, forwardRef } from 'react';
import Link from 'next/link';

import AppContext from "../context/appContext";
import Button from '../components/Button';
import QuotesArr from '../components/Icons/quotes';
import IconsArr from '../components/Icons/icons';
import styles from '../styles/Voting.module.css';
import DispatchContext from "../context/dispatchContext";

// const Icons: NextPage = () => {
const ScrollableComponent: React.ForwardRefRenderFunction<HTMLDivElement> = (props, ref) => {
  const { state } = useContext(AppContext);
  const { votingType, votedSelection } = state;
  const dispatch = useContext(DispatchContext);
  const totalPages = Math.floor((QuotesArr.length - 1) / 3);
  const scrollContainerRef = useRef<HTMLLIElement>(null);
  const scrollULRef = useRef<HTMLLIElement>(null);
  const [scrollAmount, setScrollRow] = useState<number>(0);
  const ulHeight = scrollULRef?.current?.clientHeight || 0;

  const handleCheckboxChange = (event: any) => {
    const checkboxId: string = event.target.id;
    const isChecked = event.target.checked;
    let currentSelection = votedSelection;

    if (isChecked && votedSelection.length >= 3) {
      // limit reached, prevent checkbox from being selected
      event.preventDefault();
      return;
    }

    if (isChecked) {
      // add checkbox to selected state
      currentSelection.push(checkboxId)
    } else {
      // remove checkbox from selected state
      const index = currentSelection.indexOf(checkboxId);
      currentSelection = currentSelection.splice(index, 1);
    }
    dispatch({ type: "update", key: 'votedSelection', value: currentSelection });
  };

  const handleScroll = (direction: string) => {
    const scrollContainer = scrollContainerRef.current;
    const scrollAmount = scrollContainer ? scrollContainer.clientHeight + scrollContainer.scrollTop : 0;

    if (scrollContainer) {
      if (direction === 'down') {
        setScrollRow(scrollAmount);
        scrollContainer.scrollTop = scrollAmount;
      } else if (direction === 'up' ) {
        setScrollRow(scrollContainer.scrollTop);
        scrollContainer.scrollTop -= scrollContainer.clientHeight;
      }
    }
  };

  return (
    <div style={{overflow: 'hidden'}}>
      <div className='selection-container'>
        <div className={styles.copy}>
          <p>A tua opinião importa</p>
          <h3 className={styles.title}>Escolhe os <span>{3-votedSelection.length}</span> <br/>que gostas mais</h3>
        </div>
        {/* @ts-ignore */}
        <div className={styles.grid_wrap} ref={scrollContainerRef}>
        {/* @ts-ignore */}
          <ul className={styles.grid} ref={scrollULRef}>
            {QuotesArr.map((ic, index) => {
              const CurrentIcon = QuotesArr[index];
              const quote = `quote_${index+1}`
              const isSelected = votedSelection.length > 0 ? votedSelection.includes(quote) : false;

              return (
                // @ts-ignore
                <li key={quote} style={{display: votingType === 'quotes' ? 'block' : 'none'}}>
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
            {IconsArr.map((ic, index) => {
              const CurrentIcon = IconsArr[index];
              const icon = `icon_${index+1}`
              const isSelected = votedSelection.length > 0 ? votedSelection.includes(icon) : false;

              return (
                <li key={icon} style={{display: votingType === 'icons' ? 'block' : 'none'}}>
                  <input 
                    type='checkbox'
                    id={icon}
                    value={icon} 
                    className={styles.checkbox}
                    onChange={handleCheckboxChange}
                    checked={isSelected || false}
                  />
                  <label htmlFor={icon} className={`select-item ${styles.label}`}>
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

          {votedSelection.length < 3 && <Button dir="rightBtn" bgcolor="#929096">
            <p>Avançar</p>
          </Button>}
          {votedSelection.length === 3 && <Button dir="rightBtn" bgcolor="#36333F">
            <Link href={'/message'}>Avançar</Link>
          </Button>}
        </div>

        {totalPages > 0 && 
          <div className="scrollers">
            <button className="scroll_arrow" onClick={() => handleScroll('up')}>
              <svg enableBackground="new 0 0 66 36" height="36" width="66" viewBox="0 0 66 36" xmlns="http://www.w3.org/2000/svg">
                <path fill={`${scrollAmount > 0 ? '#36333F' : '#929096'}`} d="m62.6 36h-59c-.7 0-1.3-.2-1.9-.6s-1-.9-1.3-1.5-.3-1.3-.2-2 .5-1.3.9-1.7l29.6-29.2c.3-.3.7-.6 1.1-.7.4-.2.8-.3 1.3-.3.4 0 .9.1 1.3.3s.8.4 1.1.7l29.5 29.3c.5.5.8 1.1.9 1.7.1.7.1 1.3-.2 1.9s-.7 1.1-1.2 1.5c-.6.4-1.2.6-1.9.6z"/>
              </svg>
            </button>
            <button className="scroll_arrow" onClick={() => handleScroll('down')}>
              <svg enableBackground="new 0 0 66 36" height="36" width="66" viewBox="0 0 66 36" xmlns="http://www.w3.org/2000/svg">
                <path fill={`${scrollAmount > ulHeight-500 ? '#929096' : '#36333F'}`} d="m3.5 0h59c.7 0 1.3.2 1.9.6s1 .9 1.3 1.5.3 1.3.2 2-.5 1.3-.9 1.7l-29.5 29.2c-.3.3-.7.6-1.1.7-.4.2-.9.3-1.3.3s-.9-.1-1.3-.3-.8-.4-1.2-.7l-29.5-29.2c-.4-.5-.7-1.1-.9-1.8-.1-.6 0-1.3.2-1.9.3-.6.7-1.1 1.3-1.5.5-.4 1.2-.6 1.8-.6z"/>
              </svg>
            </button>
          </div>
        }
      </footer>

    </div>
  );
};

const Icons = forwardRef<HTMLDivElement>(ScrollableComponent);
export default Icons;