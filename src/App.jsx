
import Education from './components/2-2Education/Education'
import Header from './components/1-header/Header'
import Hero from './components/2-hero/Hero'
import Project from './components/3-projects/Project'
import Activity from './components/4-Activities/Activity'
import Certificate from './components/5-Certificates/Certificate'
import Footer from './components/6-footer/Footer'


function App() {
 

  return (
    <div className="container">
      <Header />
      <Hero />
      <div className='divider'/>
      <Education/>
      <div className='divider'/>
      <Project />
      <div className='divider'/>
      <Activity />
      <div className='divider'/>
      <Certificate />
      <div className='divider'/>
      <Footer />
      <div className='divider'/>

      <a href="#up"> 
        <button  className='icon-keyboard_arrow_up scrollToTop'> </button></a>

        <div className="divider"></div>
    </div>
  )
}

export default App
