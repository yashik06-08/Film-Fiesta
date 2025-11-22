import React, { useCallback, useEffect, useState } from 'react'

function useFetch(initialUrl) {
      const [data, setData] = useState(null);
      const [isLoading, setIsLoading] = useState(false);
      const [url, setUrl] = useState(initialUrl);
      const [error, setError] = useState(null);
      //abort is used to cancel fetch(DUSRA FETCH)
      const controller = new AbortController();
      //dynamic
      //CALLBACK will return a memoized version of the callback that only changes if one of the inputs has changed.
      //cache karke rakhta hai
      const fetchData = useCallback(async() => {
      
        async function fetchData() {
          try {
            setIsLoading(true);
            const res = await fetch(url, {signal: controller.signal});
            if (res.ok) {
              const data = await res.json();
              setData(data);
              setError(null);
            } else {
              setData([]);
              setError({ status: res.status, msg: res.statusText});
            }
          } catch(ex) {
            if(ex.name !== "AbortError") {
              console.warn(ex);
              setError({status: 423, msg: ex.message});
            }
          } finally {
            setIsLoading(false);
          }
        }
    
        fetchData();
    
        return () => {
          controller.abort();
        }
      }, [url]) ;

      useEffect(()=>{
        console.log("Effect in Action....");
        fetchData();

        return() => {
            controller.abort();
        };
      },[fetchData])
      
  return  {data ,isLoading, error,setUrl};
  
}

export default useFetch

//useEffect(function)