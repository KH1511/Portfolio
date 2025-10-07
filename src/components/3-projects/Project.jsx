
import'./project.css'

export default function Project() {
  return (

    < >

    <h1 id='projects'>Projects</h1>
    <main className='flex '>

        {/*<section className='left-section flex  '>
          <button className='active'>All Projects</button>
          <button>Cybersecurity</button>
          <button>IA && Cyberscurity</button>
          <button>Administration && Networking</button>
          <button>Blockchain && Crypto</button>
          <button>Mobile && web application</button>

        </section> */}

        <section  className=' flex right-section '>

          
            <article className='card '>
            <button className=' icon'>
              <span className='icon-search'></span>
            </button>

            <div className='box '>
              
            <h2 className='title'>AI & Cybersecurity:</h2>
            <p className='sub-title'>Built and deployed a supervised ML model for network intrusion detection using Python (scikit-learn, pandas) with a Streamlit interface and Docker containerization. 
Also worked on a Spam Detection System using Naive Bayes. 
Additionally, developed an industrial machine maintenance application using IoT and AI for predictive analysis, with a Flutter web app for real-time visualization.</p>
            
           
            </div>
          </article>

           <article className='card '>
            <button className=' icon'>
              <span className='icon-locked'></span>
            </button>

            <div className='box '>
              
            <h2 className='title'>Cybersecurity</h2>
            <p className='sub-title'>Deployed a SIEM solution using ELK Stack for centralized alert monitoring and intrusion detection.

Also worked on SOC project leveraging Wazuh, Threat Intelligence, MISP, TheHive Cortex, and Shuffle for threat analysis and incident response.</p>
            
           
            </div>
          </article>

           <article className='card '>
            <button className=' icon'>
              <span className='icon-sphere'></span>
            </button>

            <div className='box '>
              
            <h2 className='title'>System Administration Projects</h2>
            <p className='sub-title'>Worked on various lab projects including Active Directory, LDAP, DNS, DHCP, Samba, Proxy, and other system administration tasks.</p>
            
            
            </div>

          </article>

           <article className='card '>
            <button className=' icon'>
              <span className='icon-embed2'></span>
            </button>

            <div className='box '>
              
            <h2 className='title'>Web and Mobile Applications</h2>
            <p className='sub-title'>Internal communication platform using MERN stack with real-time messaging. Alumni management web application with Laravel, MySQL, HTML, CSS, and Bootstrap for responsive user and admin management. E-commerce website for auto parts using WordPress and Elementor. Mobile transport management app built with Flutter and Firebase for shipment tracking, scheduling, and real-time communication. </p>
            
            
            </div>



          </article>

           <article className='card '>
            <button className=' icon'>
              <span className='icon-key'></span>
            </button>

            <div className='box '>
              
            <h2 className='title'>Blockchain & Cryptography</h2>
            <p className='sub-title'>Developed a blockchain-based diploma certification system using Python, Flask, SHA-256 PoW, and ECDSA digital signatures. The web interface allows adding, verifying, and tracking diplomas immutably and securely.

Built a Java application for RSA encryption with a Swing-based GUI to demonstrate secure data encryption and decryption.</p>
            
           
            </div>



          </article>

           <article className='card '>
            <button className=' icon'>
              <span className='icon-th-small'></span>
            </button>

            <div className='box '>
              
            <h2 className='title'>Other</h2>
            <p className='sub-title'>Worked on various projects over 6 years, including basic CRUD applications using Java and C++, network simulations of multiple protocols in Packet Tracer, and other small-scale projects.</p>
            
            
            </div>



          </article>

    
         

        
        </section>
    </main>

    </>
  )
}

