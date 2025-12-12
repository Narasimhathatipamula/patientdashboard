import React from "react";
import Container from 'react-bootstrap/container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import BloodPressureChart from "./components/BloodPressureChart";

import image from "./images/TestLogo@2x.png";

import image1 from "./images/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png"

import image3 from "./images/settings_FILL0_wght300_GRAD0_opsz24.png";
import image4 from "./images/more_vert_FILL0_wght300_GRAD0_opsz24.png";
import "./App.css";

function App() {




  return (
    <div>


      <Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand className="nav-home" href="#home">
            <img style={{height: "45px",left: "20px", width: "200px", top: "30px"}} src={image} /></Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#Overview">Overview</Nav.Link>
            <Nav.Link href="#Patients">Patients</Nav.Link>
            <Nav.Link href="#Schedule">Schedule</Nav.Link>
             <Nav.Link href="#Message">Message</Nav.Link>
              <Nav.Link href="#Transections">Transections</Nav.Link>
            
           
          </Nav>
          
            <img style={{marginTop: "-1%"}}  src={image1} alt="this is doctr img" />
            <div className="one">
                 <p style={{marginTop: "2%", color: "white"}}>Dr. Jose Simmons</p>
          <p style={{marginTop: "-11%", color: "white"}}>General Practitioner</p>
            </div>

            <img style={{marginLeft:"5%"}} src={image3} alt="" />
             <img style={{marginLeft:"5%"}} src={image4} alt="" />
         
        </Container>
      </Navbar>
    
     <BloodPressureChart />
   
   
      </div>
  );
}

export default App;





