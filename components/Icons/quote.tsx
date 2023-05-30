export const Quote = (props: { classes: any, fill: string }) => {
  const { fill, classes } = props;
  return (
    <svg className={classes} width="70" viewBox="0 0 42 51" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 16.6029C1 12.1756 2.43979 8.63858 5.31936 5.992C8.19892 3.34541 12.4258 2.01476 18 2L18 6.85535C12.4205 6.85535 9.63075 10.1045 9.63075 16.6029L18 16.6029L18 34L0.999998 34L1 16.6029Z" stroke={fill} strokeWidth="2" strokeMiterlimit="10"/>
      <path d="M41 34.3971C41 38.8244 39.5602 42.3614 36.6806 45.008C33.8011 47.6546 29.5742 48.9852 24 49V44.1447C29.5795 44.1447 32.3692 40.8955 32.3692 34.3971H24V17H41V34.3971Z" stroke={fill} strokeWidth="2" strokeMiterlimit="10"/>
    </svg>
  );
}