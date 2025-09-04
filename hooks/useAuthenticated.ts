import { IS_AUTHENTICATED } from '@/constants/localStorageFieldNames';
import { LOGIN_PAGE } from '@/constants/pageUrls';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react'

const useAuthenticated = () => {
  
  const router = useRouter()

  
  useEffect(() => {
    const isAuthenticated = localStorage.getItem(IS_AUTHENTICATED)
    
    if (!isAuthenticated) {
      router.push(LOGIN_PAGE)
    }
  }, [])
}

export default useAuthenticated;