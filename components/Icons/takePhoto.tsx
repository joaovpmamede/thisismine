export type Props = {
  onClick: (event?: React.MouseEvent<SVGSVGElement, MouseEvent>) => void;
}

export const TakePhoto = (props: Props) => {
  return (
    <svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" onClick={props.onClick}>
      <circle cx="64" cy="64" r="64" fill="#36333F"/>
      <path d="M113 64C113 91.6235 90.8288 114 63.5 114C36.1712 114 14 91.6235 14 64C14 36.3764 36.1712 14 63.5 14C90.8288 14 113 36.3764 113 64Z" fill="#36333F" stroke="white" strokeWidth="2"/>
      <rect x="48.2726" y="48.7728" width="30.4545" height="30.4545" rx="2" stroke="white" strokeWidth="2"/>
    </svg>
  );
}