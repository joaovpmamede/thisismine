import type { NextPage } from 'next';
import { useState, useContext, useCallback } from 'react';
import Link from 'next/link';

import AppContext from "../context/appContext";
import styles from '../styles/Voting.module.css';
import Button from '../components/Button';
import { Icon1, Icon2, Icon3, Icon4, Icon5, Icon6, Icon7, Icon8, Icon9, Icon10, Icon11, Icon12, Icon13, Icon14, Icon15, Icon16, Icon17, Icon18, Icon19, Icon20, Icon21, Icon22, Icon23, Icon24, Icon25, Icon26, Icon27 } from '../components/Icons/icons';


const Voting: NextPage = () => {
  const { state } = useContext(AppContext);
  const { icon } = state;

  const Icons = [Icon1, Icon2, Icon3, Icon4, Icon5, Icon6, Icon7, Icon8, Icon9, Icon10, Icon11, Icon12, Icon13, Icon14, Icon15, Icon16, Icon17, Icon18, Icon19, Icon20, Icon21, Icon22, Icon23, Icon24, Icon25, Icon26, Icon27];
  const totalPages = Math.floor((Icons.length - 1) / 10);

  const [currentPage, setCurrentPage] = useState<number>(0);

  const [selected, setSelected] = useState({});

  const handleCheckboxChange = (event: any) => {
    const checkboxId = event.target.id;
    const isChecked = event.target.checked;

    if (isChecked && Object.keys(selected).length >= 4) {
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


  const handleUp = useCallback((e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    if (totalPages <= 0) return false;

    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    } else {
      return false;
    }

  }, [currentPage, setCurrentPage, totalPages]);

  const handleDown = useCallback((e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    if (totalPages <= 0) return false;

    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    } else {
      return false;
    }

  }, [currentPage, setCurrentPage, totalPages]);


  return (
    <div className={`container select-container`}>
      <div className="select-grid_wrap">
        <div className="select-grid" style={{ transform: `translateY(${-1 * currentPage * 438}px)` }}>
          {Icons.map((ic, index) => {
            const CurrentIcon = Icons[index];
            // console.log(selectedCheckboxes)

            return (
              <>
                <input 
                  type='checkbox'
                  id={`icon${index}`}
                  value={`icon${index}`} 
                  className={styles.checkbox}
                  onChange={handleCheckboxChange}
                  checked={selected[`icon${index}`] || false}
                />
                <label htmlFor={`icon${index}`} className={`select-item ${styles.label}`}>
                  <CurrentIcon color="black" />
                </label>
              </>
            );
          })}
        </div>
      </div>
      <div className="btns">
        <Button dir="leftBtn" bgcolor="#fff" bordercolor="#75D0D1" color="#36333F">
          <Link href={'/type'}>Voltar</Link>
        </Button>

        {icon && <Button dir="rightBtn" bgcolor="#36333F" bordercolor="#36333F" color="#75D0D1">
          <Link href={'#'}>Votar</Link>
        </Button>}

        {totalPages > 0 ?
          <div className="scrollers">
            <a className="scroll_arrow" onClick={(e) => handleUp(e)}>
              <svg width="66" height="36" viewBox="0 0 66 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.4098 1.71151e-05H62.4197C63.092 0.00138855 63.7488 0.199926 64.3074 0.570662C64.8661 0.941399 65.3017 1.46778 65.5592 2.08344C65.8168 2.6991 65.8848 3.37651 65.7548 4.03044C65.6248 4.68437 65.3025 5.28555 64.8285 5.75825L35.3236 35.011C35.0073 35.3247 34.6317 35.5735 34.2184 35.7432C33.8051 35.913 33.3621 36.0004 32.9148 36.0004C32.4674 36.0004 32.0244 35.913 31.6111 35.7432C31.1978 35.5735 30.8222 35.3247 30.5059 35.011L1.00093 5.75825C0.523381 5.28691 0.197971 4.68552 0.0659197 4.03039C-0.0661315 3.37527 0.0011522 2.69598 0.259308 2.07888C0.517464 1.46177 0.954833 0.934686 1.51579 0.564536C2.07675 0.194387 2.73597 -0.00211166 3.4098 1.71151e-05Z" fill="#75D0D1" />
              </svg>
            </a>
            <a className="scroll_arrow" onClick={(e) => handleDown(e)}>
              <svg width="66" height="36" viewBox="0 0 66 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M62.5896 36.0001H3.57979C2.90596 36.0022 2.24665 35.8057 1.68569 35.4356C1.12473 35.0654 0.687452 34.5383 0.429297 33.9212C0.171141 33.3041 0.103767 32.6248 0.235818 31.9697C0.367869 31.3146 0.69337 30.7132 1.17092 30.2419L30.6758 1.01108C30.9921 0.697417 31.3677 0.448592 31.781 0.278836C32.1943 0.109081 32.6373 0.0217285 33.0847 0.0217285C33.532 0.0217285 33.9751 0.109081 34.3884 0.278836C34.8017 0.448592 35.1772 0.697417 35.4935 1.01108L64.9985 30.2638C65.465 30.7376 65.7806 31.3368 65.9064 31.9871C66.0321 32.6373 65.9623 33.3098 65.7056 33.921C65.4489 34.5322 65.0167 35.0552 64.4627 35.4248C63.9087 35.7944 63.2574 35.9945 62.5896 36.0001Z" fill="#75D0D1" />
              </svg>
            </a>
          </div>
          :
          <span></span>
        }
      </div>

    </div>
  );
};

export default Voting;
