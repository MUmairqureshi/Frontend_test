import React from 'react';
import Header from './Header';

const DefaultLaayout = (props) => {
  return (
    <>
      <Header />
      {props.children}
    </>
  );
};

export default DefaultLaayout;
