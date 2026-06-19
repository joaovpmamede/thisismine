import {
  useState,
  useContext,
  useCallback,
  useRef,
  forwardRef,
  useEffect,
} from 'react';
import Link from 'next/link';

import AppContext from '../context/appContext';
import DispatchContext from '../context/dispatchContext';
import Button from '../components/Button';

const ScrollableComponent: React.ForwardRefRenderFunction<HTMLDivElement> = (
  props,
  ref
) => {
  const { state } = useContext(AppContext);
  const { color, machine } = state;
  const dispatch = useContext(DispatchContext);
  const [machines, setMachines] = useState([]);
  const [selected, setSelected] = useState<AppContext['state']['color']>(color);
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleColorSelection = useCallback(
    (e: any, color: string) => {
      setSelected(color);
      dispatch({ type: 'update', key: 'color', value: color });
    },
    [dispatch, setSelected]
  );

  const scrollContainerRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    dispatch({ type: 'update', key: 'type', value: null });
    dispatch({ type: 'update', key: 'design', value: null });
  }, []);

  const handleScroll = (direction: string) => {
    const scrollContainer = scrollContainerRef.current;
    const scrollAmount = scrollContainer
      ? scrollContainer.clientHeight + 20
      : 0;

    if (scrollContainer) {
      if (direction === 'down') {
        setScrollPosition(scrollAmount);
        scrollContainer.scrollTop += scrollAmount;
      } else if (direction === 'up') {
        setScrollPosition(0);
        scrollContainer.scrollTop -= scrollAmount;
      }
    }
  };

  useEffect(() => {
    const handleContainerScroll = () => {
      const scrollContainer = scrollContainerRef.current;
      if (scrollContainer) {
        setScrollPosition(scrollContainer.scrollTop);
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleContainerScroll);

      return () => {
        scrollContainer.removeEventListener('scroll', handleContainerScroll);
      };
    }
  }, []);

  useEffect(() => {
    async function loadPosts() {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp-json/uniqos/v1/machines/?model=${machine}`
      );
      if (!response.ok) {
        return;
      }

      const machines = await response.json();
      setMachines(machines);
    }

    loadPosts();
  }, []);

  return (
    <div>
      <div className="selection-container">
        <h3 className="selection-title">Escolhe a cor da tua máquina</h3>
        <div className="selection" ref={scrollContainerRef}>
          <ul className="selection-grid">
            {machines.map((machine: any, index: number) => {
              return (
                <li
                  className={`selection-item ${
                    selected && selected === machine.color
                      ? 'selection-selected'
                      : ''
                  }`}
                  key={machine.id}
                  onClick={(e) => handleColorSelection(e, machine.color)}
                >
                  <img
                    src={machine.image}
                    // width="214"
                    // height="337"
                    alt={machine.name}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <footer className="footer">
        <div className="footer__btns">
          <Button dir="leftBtn" bgcolor="#929096">
            <Link href={'/machine'}>Voltar</Link>
          </Button>

          {!color && (
            <Button dir="rightBtn" bgcolor="#929096">
              <p>Avançar</p>
            </Button>
          )}
          {color && (
            <Button dir="rightBtn" bgcolor="#36333F">
              <Link href={machine === 'veev' ? '/design' : '/type'}>
                Avançar
              </Link>
            </Button>
          )}
        </div>
        {machines.length > 3 && (
          <div className="scrollers">
            <button className="scroll_arrow" onClick={() => handleScroll('up')}>
              <svg
                enableBackground="new 0 0 66 36"
                height="36"
                width="66"
                viewBox="0 0 66 36"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill={`${scrollPosition > 0 ? '#36333F' : '#929096'}`}
                  d="m62.6 36h-59c-.7 0-1.3-.2-1.9-.6s-1-.9-1.3-1.5-.3-1.3-.2-2 .5-1.3.9-1.7l29.6-29.2c.3-.3.7-.6 1.1-.7.4-.2.8-.3 1.3-.3.4 0 .9.1 1.3.3s.8.4 1.1.7l29.5 29.3c.5.5.8 1.1.9 1.7.1.7.1 1.3-.2 1.9s-.7 1.1-1.2 1.5c-.6.4-1.2.6-1.9.6z"
                />
              </svg>
            </button>
            <button
              className="scroll_arrow"
              onClick={() => handleScroll('down')}
            >
              <svg
                enableBackground="new 0 0 66 36"
                height="36"
                width="66"
                viewBox="0 0 66 36"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill={`${scrollPosition > 0 ? '#929096' : '#36333F'}`}
                  d="m3.5 0h59c.7 0 1.3.2 1.9.6s1 .9 1.3 1.5.3 1.3.2 2-.5 1.3-.9 1.7l-29.5 29.2c-.3.3-.7.6-1.1.7-.4.2-.9.3-1.3.3s-.9-.1-1.3-.3-.8-.4-1.2-.7l-29.5-29.2c-.4-.5-.7-1.1-.9-1.8-.1-.6 0-1.3.2-1.9.3-.6.7-1.1 1.3-1.5.5-.4 1.2-.6 1.8-.6z"
                />
              </svg>
            </button>
          </div>
        )}
      </footer>
    </div>
  );
};

const Machine = forwardRef<HTMLDivElement>(ScrollableComponent);

export default Machine;
