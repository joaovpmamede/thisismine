import styled from "styled-components";

const Button =
  styled.button <
    {
      dir?: string;
      bgcolor?: string;
      color?: string;
      bordercolor?: string;
      height?: number;
    } >
    `
  background-color: ${(props) =>
      props.bgcolor ? props.bgcolor : "transparent"};
  color: ${(props) =>
      props.color ? props.color : "#fff"};
  border-top-left-radius: ${(props) => props.dir ? props.dir === 'rightBtn' ? '0' : '25px' : '25px'}; 
  border-bottom-left-radius: ${(props) => props.dir ? props.dir === 'rightBtn' ? '0' : '25px' : '25px'}; 
  border-top-right-radius: ${(props) => props.dir ? props.dir === 'leftBtn' ? '0' : '25px' : '25px'}; 
  border-bottom-right-radius: ${(props) => props.dir ? props.dir === 'leftBtn' ? '0' : '25px' : '25px'};
  font: ${(props) => props.height ? '700 10px/50px "IBM Plex Mono", monospace' : '700 11px/50px "IBM Plex Mono", monospace'}; ;
  text-transform: uppercase;
  display: block;
  width: ${(props) => props.height ? '90px' : '150px'};
  height: ${(props) => props.height ? `${props.height}px` : '50px'};
  line-height: ${(props) => props.height ? `${props.height-2}px` : '47px'};
  text-align: center;
  outline: none;
  padding: 0;
  border-size: 1px;
  border-style: solid;
  border-color: ${(props) => props.bordercolor ? props.bordercolor : props.bgcolor};

  a {
    display: block;
    width: 100%;
    height: 100%;
  }
`;

export default Button;