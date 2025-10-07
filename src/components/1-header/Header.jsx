
import "./header.css"

export default function header() {
  return (
    <header className='flex'>
      
      <div className="avatar-parent flex" > 
        <img src="./profil.png" alt="" className="avatar" />
        <p>KHADIJA AMECHATE</p>
      </div>

      <nav id="up"> 
        <ul className='flex'>
          <li>
            <a href="#about">About</a></li>

            
          <li>

          </li>
          <li>
            <a href="#projects">Projects</a>
            </li>
          <li>
            <a href="#activities">Activities</a>
            </li>
          <li>
            <a href="#certificates">Certificates</a>
            </li>
        
          <li>
            <a href="#contact">Contact</a>
            </li>
        </ul>
      </nav>
      <div/>
    </header>
  )
}
