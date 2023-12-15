import { useState, useContext, useCallback, useRef, forwardRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import AppContext from "../context/appContext";
import DispatchContext from "../context/dispatchContext";
import Button from '../components/Button';


// const Quote: NextPage = () => {
const ScrollableComponent: React.ForwardRefRenderFunction<HTMLDivElement> = (props, ref) => {
  const { state } = useContext(AppContext);
  const { quote } = state;
  const dispatch = useContext(DispatchContext);
  const [totalRows, setTotalRows] = useState<number>(0);
  const [quotes, setQuotes] = useState([]);
  const [selected, setSelected] = useState<AppContext['state']['quote']>(quote);
  const [scrollAmount, setScrollRow] = useState<number>(0);
  const scrollContainerRef = useRef<HTMLLIElement>(null);
  const scrollULRef = useRef<HTMLLIElement>(null);
  const ulHeight = scrollULRef?.current?.clientHeight || 0;

  const handleQuoteSelection = useCallback((selectedQuote: string) => {
    setSelected(selectedQuote);
    dispatch({ type: "update", key: 'quote', value: selectedQuote });
  }, [dispatch, setSelected]);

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

  useEffect(() => {
    const handleContainerScroll = () => {
      const scrollContainer = scrollContainerRef.current;
      if(scrollContainer) {
        setScrollRow(scrollContainer.scrollTop);
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if(scrollContainer) {
      scrollContainer.addEventListener('scroll', handleContainerScroll);

      return () => {
        scrollContainer.removeEventListener('scroll', handleContainerScroll);
      };
    }
  }, []);

  useEffect(() => {
    async function loadPosts() {
      const response = await fetch(`${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp-json/uniqos/v1/quotes`);
      if(!response.ok) {
        return;
      }

      const quotes = await response.json();
      setQuotes(quotes);
      setTotalRows(Math.floor(quotes.length / 5) - 2);
    }

    loadPosts();
  }, [totalRows]);

  return (
    <div className="container select-container">
      {/* @ts-ignore */}
      <div className="select-grid_wrap" ref={scrollContainerRef}>
        {/* @ts-ignore */}
        <ul className="select-grid" ref={scrollULRef}>
          {quotes.map((quote: any, index: number) => {
            const isSelected = selected === quote.id;

            return (
              <li key={quote.id}>
                <button 
                  className={`select-item ${isSelected ? 'selected' : ''}`} 
                  onClick={() => handleQuoteSelection(quote.id)}
                >
                  <Image 
                    layout="intrinsic" 
                    src={isSelected ? quote.selected_image : quote.default_image} 
                    width="260" 
                    height="260" 
                    alt={quote.name} 
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <footer className="footer">
        <div className="footer__btns">
          <Button dir="leftBtn" bgcolor="#929096">
            <Link href={'/type'}>Voltar</Link>
          </Button>

          {!quote && <Button dir="rightBtn" bgcolor="#929096">
            <p>Avançar</p>
          </Button>}
          {quote && <Button dir="rightBtn" bgcolor="#36333F">
            <Link href={'/preview'}>Avançar</Link>
          </Button>}
        </div>

        {totalRows > 0 &&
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

const Quote = forwardRef<HTMLDivElement>(ScrollableComponent);
export default Quote;
