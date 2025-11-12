import React from 'react'
import "./Footer.css"
import otprav from  "../../assets/svg/otpr.svg"
function Footer() {

  function otpr() {
    alert("отправленоо")
  }
  function unp(){
    let a = prompt("пишите сюда там не работет")
    if(a){
      alert("МООЛОДЕЦ")
    }
  }
  return (
    <div className='footer'>
      <div className='content'>
        <h1>Exclusive</h1>
        <h2>Subscribe</h2>
        <h4>Get 10% off your first order</h4>
        <div className='flex'>
          <input type="text" placeholder='Enter your email' onClick={unp} />
        <img src={otprav} alt=""  onClick={otpr}/>
        </div>
      </div>
      <div className='content'>
        <h1>Support</h1>
        <h5>111 Bijoy sarani, Dhaka, <br />  DH 1515, Bangladesh.</h5>
        <h5>exclusive@gmail.com</h5>
        <h5>+88015-88888-9999</h5>
      </div>
      <div className='content'>
        <h1>Account</h1>
        <h5>My Account</h5>
        <h5>Login / Register</h5>
        <h5>Cart</h5>
        <h5>Wishlist</h5>
        <h5>Shop</h5>
      </div>
      <div className='content'>
        <h1>Quick Link</h1>
        <h5>Privacy Policy</h5>
        <h5>Terms Of Use</h5>
        <h5>FAQ</h5>
        <h5>Contact</h5>
      </div>
    </div>
  )
}

export default Footer
