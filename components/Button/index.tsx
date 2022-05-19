import styled from "styled-components";

const Button =
  styled.button <
    {
      dir?: string;
      bgcolor?: string;
      color?: string;
      bordercolor?: string;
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
  font: 700 11px/50px 'IBM Plex Mono', monospace;
  text-transform: uppercase;
  display: block;
  width: 150px;
  height: 50px;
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