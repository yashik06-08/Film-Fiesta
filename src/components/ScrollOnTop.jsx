import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom';

function ScrollOnTop() {
  function ScrollToTop() {
  const loc = useLocation();

  console.log(loc);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc]);

  return null;
}

}

export default ScrollOnTop