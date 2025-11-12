import React, {useState} from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { FaPlusCircle } from "react-icons/fa";
import { increment, minus, send, addColor,addColor1} from '../redux/slice/countSlice';
import { FaMinusCircle } from "react-icons/fa";
import { BiMinus } from "react-icons/bi";


function Contact() {
  const {timer, color} = useSelector((state) => state.counter)
  const dispatch = useDispatch()
  const [text, setText] = useState("")
  const [text1, setText1] = useState("")
  return (
    <div>
      Contact
      <h2>{timer}</h2>
      <button onClick={
        () => dispatch(increment())}><FaPlusCircle/></button>
        <button onClick={
        () => dispatch(minus())}><FaMinusCircle /></button>
        <button onClick={() => dispatch(send(7))}>Send</button> <br />
        <input 
        type="text" 
        value={text}
        placeholder='text'
        onChange={(e) => setText(e.target.value)}
        />
        
        <button onClick={() => dispatch(addColor(text,text1))}>Add</button>
        <div className='flexp'>
          <div style={{width: "200px", height: "250px", backgroundColor: color,}}></div>
        <div style={{width: "200px", height: "250px", backgroundColor: color,}}></div>
        <div style={{width: "200px", height: "250px", backgroundColor: color,}}></div>
        </div>
    </div>
  )
}

export default Contact
