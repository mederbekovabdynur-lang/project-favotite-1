import React from 'react'
import image1 from "../../assets/image/image1.png"
import "./Card.scss"
import star from "../../assets/svg/star.svg"
import { CiHeart } from "react-icons/ci";
import { IoEyeOutline } from "react-icons/io5";
import { useDispatch } from 'react-redux';
import { addWish } from '../../redux/slice/WishSlice';
import { Link } from 'react-router-dom';
import Upslice from '../../pages/Upslice';
function Card({data}) {

  function FindNewPrice(price,discount){
    return price - (price * discount / 100)
  }

  const dispatch = useDispatch()
  function click(Upslice) {}
  Upslice()
  
          
  return (
    <div className='card'>
      <div className='cardImg'>
        <img src={data.thumbnail} alt="" />
        <div className='discount'>-{data.discountPercentage}%</div>
        <div className='icons'><CiHeart onClick={() => dispatch(addWish(data))} className='heart'/> <IoEyeOutline  className='eye'/></div>
        <Link to={"upslice"}><button onClick={click} className='cardBtn'>Add To Cart</button></Link>
      </div>
      <div className='cardTxt'>
        <h1>{data.title}</h1>
        <div className='prices'>
            <p className='newPrice'>${FindNewPrice(data.price,data.discountPercentage).toFixed(2)}</p>
            <p className='oldPrice'>${data.price}</p>
        </div>
        <div className='rate'>
            {
                [1,2,3,4,5].map((item) => (
                    <img src={star} key={item} alt="" />
                ))
            }
            (88)
        </div>
      </div>
    </div>
  )
}

export default Card
