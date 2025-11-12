import React from 'react'
import "./WishCard.scss"
import gucci from "../../assets/image/Gucci.png"
import Cart from "../../assets/svg/cart.svg"
import { RiDeleteBin5Fill } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { deleteWish } from '../../redux/slice/WishSlice';
function WishCard({data}) {
  const dispatch = useDispatch()
  return (
    <div className='wishcard'>
      <div className='wish-image'>
        <img src={data.thumbnail} alt="" />
        <div className='discount'>
          <h6>10%</h6>
        </div>
        <div className='icons'>
          <RiDeleteBin5Fill onClick={() => dispatch (deleteWish(data.id))} className='delete'/>
        </div>
        <button className='btn'>
          <img className='cart' src={Cart} alt="" />
          Add To Card
        </button>
      </div>
      <div className='wish-content'>
        <h3>Gucci duffle bag</h3>
        <div className='prices'>
          <p className='new-price'>$960</p>
          <p className='old-price'>$1160</p>
        </div>
      </div>
    </div>
  )
}

export default WishCard
