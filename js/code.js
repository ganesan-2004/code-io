import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

//FireStore
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";



const firebaseConfig = {
    apiKey: "AIzaSyDU4kPwtFrz8Q5AhvrmU_Ycj3bE9lEfvkg",
    authDomain: "signupform-f17b3.firebaseapp.com",
    projectId: "signupform-f17b3",
    storageBucket: "signupform-f17b3.firebasestorage.app",
    messagingSenderId: "256192450898",
    appId: "1:256192450898:web:20310c58e052aaceed2a8b"
  };

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)

let name = document.getElementById('name')
let emailid = document.getElementById('email')
let password = document.getElementById('password')
let form = document.getElementById('form')
form.addEventListener('submit',signup)
 function signup(e){
    e.preventDefault()
    
    console.log(emailid.value,password.value)
// const uservalue = await createUserWithEmailAndPassword(auth,emailid.value,password.value)
// console.log(uservalue)

// await addDoc(collection(db,"user"),{
//     uid:uservalue.user.uid,
//     name:name.value
// })

}
