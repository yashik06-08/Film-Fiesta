import React, { useEffect } from 'react'

function useDynamicTitle(title) {
    useEffect(()=> {
        document.title = title

        return () => {
            document.title = import.meta.env.VITE_PROJECT_TITLE;
        }
    },[]);
  
}

export default useDynamicTitle