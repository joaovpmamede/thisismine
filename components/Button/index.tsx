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
      props.bgcolor ? props.bgcolor : "#929096"};
  color: ${(props) =>
      props.color ? props.color : "#fff"};
  border-radius: 25px;
  font: ${(props) => props.height ? '700 10px/50px "IBM Plex Mono", monospace' : '700 11px/50px "IBM Plex Mono", monospace'}; ;
  text-transform: uppercase;
  display: block;
  width: ${(props) => props.height ? '90px' : '150px'};
  height: ${(props) => props.height ? `${props.height}px` : '50px'};
  line-height: ${(props) => props.height ? `${props.height-2}px` : '47px'};
  text-align: center;
  outline: none;
  padding: 0;

  a {
    display: block;
    width: 100%;
    height: 100%;
  }
`;

export default Button;