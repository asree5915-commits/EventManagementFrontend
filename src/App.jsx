import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Customer from './components/Customer'
import Organizer from './components/Organizer'
import Register from './components/Register'
import Viewdetails from './components/Viewdetails'
import Editevent from './components/Editevent'
import Managebookings from './components/Managebookings'
import Createevent from './components/Createevent'
import Booking from './components/Booking'
import ConfirmBooking from './components/ConfirmBooking'
import Mybookings from './components/Mybookings'
import Payment from './components/Payment'
import EventDetails from './components/EventDetails'
import Home from './components/Home'
import PaymentSuccess from './components/PaymentSuccess'
import ViewTicket from './components/ViewTicket'
function App() {
  
  const [count, setCount] = useState(0)
  

  return (
    <>
      <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Login/>} />
        
        <Route path="/customer" element={<Customer />} />
        <Route path="/organizer" element={<Organizer />} />
        <Route path="/register" element={<Register />} />
        <Route path="/viewdetails/:id" element={<Viewdetails />} />
        <Route path="/editevent/:id" element={<Editevent />} />
        <Route path="/managebookings/:id" element={<Managebookings />} />
        <Route path="/createevent" element={<Createevent/>}/>
        <Route path="/booking/:id" element={<Booking />} />   
        <Route path="/confirmbooking" element={<ConfirmBooking />} />
        <Route path="/mybookings" element={<Mybookings/>}/> 
        <Route path="/payment" element={<Payment />} />
        <Route path="/eventdetails" element={<EventDetails />} />
        <Route path="/home" element={<Home />} />
        <Route path="/paymentsuccess" element={<PaymentSuccess />} />
        <Route path="/viewticket" element={<ViewTicket />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
