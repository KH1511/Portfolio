
import  './hero.css'

export default function Hero() {
  return (
    <section className='hero flex'>

      <div className='image-section'>
        <img src="./itsme.png" alt="profile" />


      </div>
       
      <div className='left-section '>
        <div> 
          <h1 >Hi, I'm <span className='title'>Khadija AMECHATE</span></h1>
          <p className='title2 '>Engineering Student in Computer Engineering, Cybersecurity and Digital Trust</p>
        </div>
        <a href="https://drive.google.com/file/d/1mTwC2mW1bmgBIygq9IrMNpxa2llClQsW/view?usp=sharing"><button> Download cv</button></a>
        

        <div className='icons flex'>
  <a href="https://www.linkedin.com/in/khadija-amechate-63975222b" target="_blank" rel="noopener noreferrer">
    <div className="icon icon-linkedin-square"></div>
  </a>

  <a href="https://github.com/KH1511" target="_blank" rel="noopener noreferrer">
    <div className="icon icon-github-square"></div>
  </a>

  <a href="amchatekhadija@gmail.com">
    <div className="icon icon-envelope"></div>
  </a>

  <a href="tel:+212772061566">
    <div className="icon icon-phone-square"></div>
  </a>
</div>
      </div>

      

    </section>
  ) 
}
