import React, { useState, useEffect } from 'react'
import { getevents, getusers } from '../services/apicalls'
import { useNavigate } from 'react-router-dom'
function Organizer() {
  const navigate = useNavigate()

  const [username, setusername] = useState('')
  const [events, setevents] = useState([])

  async function fetchusers(){
    const res=await getusers()
    setusername(res.data.username)
  }
  async function fetchevents() {
    const res = await getevents()
    setevents(res.data)
  }
  function viewdetails(id) {
    console.log(id)
    navigate(`/viewdetails/${id}`)
  }

  function editevent(id) {
      console.log(id)
      navigate(`/editevent/${id}`)
  }

  function managebookings(id) {
      navigate(`/managebookings/${id}`)
  }
  function createnewevent(){
    navigate('/createevent')
  }
  useEffect(()=>{
    fetchusers()
    fetchevents()
  },[])

  return (
    <div className="container-fluid py-5">
      <div className="container">

        {/* Welcome */}
        <div className="welcome p-5 mb-4 rounded-4 text-white">

          <h2>Welcome to {username}</h2>
          <p>Manage your events in one place.</p>

          <button className="btn btn-warning mt-2" onClick={createnewevent}>
    + Create New Event
</button>
        </div>

        {/* Dashboard Cards */}
        <div className="row mb-5">

          <div className="col-md-4 mb-3">
            <div className="card p-4 shadow-sm border-0">
              <h6>Total Events</h6>
              <h2 className="text-primary">{events.length}</h2>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card p-4 shadow-sm border-0">
              <h6>Total Bookings</h6>
              <h2 className="text-success">120</h2>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card p-4 shadow-sm border-0">
              <h6>Upcoming Events</h6>
              <h2 className="text-warning">03</h2>
            </div>
          </div>

        </div>

        {/* My Events */}
        <h3 className="mb-4">My Events</h3>

        <div className="row">

          {events.map((event) => (

            <div className="col-lg-4 col-md-6 mb-4" key={event.id}>

              <div className="card h-100 shadow-sm border-0">

                <img
                  src={event.image}
                  alt={event.name}
                  style={{height:'180px', objectFit:'cover'}}
                />

                <div className="card-body p-4">

                  <h5>{event.name}</h5>

                  <p>📅 {event.date}</p>
                  <p>🕒 {event.time}</p>
                  <p>📍 {event.venue}</p>

                  <div className="d-grid gap-2">

                    <button className="btn btn-primary" onClick={() => viewdetails(event.id)}>
                      View Details
                    </button>

                    <button className="btn btn-outline-primary" onClick={() => editevent(event.id)}>
                      Edit Event
                    </button>

                    <button className="btn btn-dark"onClick={() => managebookings(event.id)}>
                      Manage Bookings
                    </button>

                  </div>

                </div>
              </div>
            </div>

          ))}

        </div>

      </div>
    </div>
  )
}

export default Organizer
