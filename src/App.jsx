import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useSelector,useDispatch } from 'react-redux'
import { addBook } from './store/slice/SocialSlice'

function App() {
  let books=useSelector(state => state.Social.books)
  const dispatch=useDispatch();

  function addBookToTheSlice(){
console.log("Add book")
dispatch(addBook("Social Book 3"))
  }

  function PrintCurrentBooks(){
    console.log("Current books :" , books)
  }

  return (
    <>
     
<button onClick={addBookToTheSlice}>Add Book</button>

<button onClick={PrintCurrentBooks}>Get Book</button>

    </>
  )
}

export default App
