import {initializeApp} from "firebase/app" 
import firestore from "firebase/firestore" 
import firebaseConfig from '@/config/firebaseConfig';
// import { initializeApp } from 'firebase-admin/app';
import { getFirestore, collection, getDocs, setDoc, updateDoc, getDoc, doc } from "firebase/firestore";

const app = initializeApp(firebaseConfig)

const db = getFirestore(app)

export async function updateAccessToken (token: string, tokenId: string) {
  try {
    const currentAccessTokenRef = doc(db, "authentications", tokenId);
   
    await updateDoc(currentAccessTokenRef, { token });

  } catch (e) {
    throw(e)

  }
}

export async function getTokenByDocId (docId: string) {
  try {
    const currentAccessTokenRef = doc(db, "authentications", docId);  

    const docSnap = await getDoc(currentAccessTokenRef);

    return docSnap.data()?.token;

  } catch (e) {
    throw(e)

  }
}

// TODO: This method is for testing should be removed
export async function getCustomerNames () {
  try {
    const currentAccessTokenRef = collection(db, "customers");  

    const docSnap = await getDocs(currentAccessTokenRef);

    return docSnap;

  } catch (e) {
    throw(e)

  }
}