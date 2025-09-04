import React, { useEffect } from 'react'

const useBodyOverflow = (isOpen: boolean) => {
  useEffect(() => {
    if (isOpen) {
      
      // document.body.style.overflowX = "auto";
      document.body.style.overflowY = "hidden";
    }
    if (!isOpen) {
      document.body.style.overflowY = "auto";
    }
  }, [isOpen])
}

export default useBodyOverflow;