import React from 'react';
import  './footer.css';

export default function Footer () {
  return (
    <section id='contact' className='contact'>
      <h1 className='title'>
        <span className='icon-envelope'></span>
        Contact
      </h1>
      <div className='flex '>
        <form action="" className=''> 
          
          <div>
          <label htmlFor="">Name&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</label>
          <input required type="text" name='' id="name" />
          </div>

          <div className='flex' style={{marginTop: "24px"}}>

          <label htmlFor="">Email&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</label>
          <input required type="email" name='' id="email" />
          </div>

          <div className='flex' style={{marginTop: "24px"}}>
          <label htmlFor="">Message&nbsp;</label>
          <textarea required name="" id="message"></textarea>
          </div>

          <button className='submit'>Submit</button>
          
        </form>
        <div className="annimation "> 
          <img src="./contact.gif" alt="" />
        </div>
      </div>
    </section>
  )
}
 