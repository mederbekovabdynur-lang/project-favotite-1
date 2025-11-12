import React from 'react'
import phone2 from "./../assets/image/phone2.png"
import { Link } from 'react-router-dom'
function Signup() {
    return (
        <div className='signupBody'>
            <img src={phone2} className='shop' alt="" />
            <div className='signupInput'>
                <div className='signupTxt'>
                    <h1>Create an account</h1>
                    <h2>Enter your details below</h2>
                </div>
                <input type="text" placeholder='Name' />
                <input type="text" placeholder='Email or Phone Number' />
                <input type="text" placeholder='Password' />
                <div className='signupBtn'>
                    <button className='create'>Create Account</button>
                    <button className='google'>Sign up with Google</button>
                    <p>Already have account? <Link to={"register"}>Sign in</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Signup