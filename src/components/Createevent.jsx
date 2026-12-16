
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { postevent } from '../services/apicalls'

function Createevent() {

  const navigate = useNavigate()

  const [data, setdata] = useState({
    name: '',
    description: '',
    venue: '',
    date: '',
    time: '',
    price: '',
    total: '',
    available_seats: '',
    image: ''
  })

//   async function createevent(event) {
//     event.preventDefault()

//     try {
//         let res = await postevent(data)

//         if (res.status === 201) {
//             navigate('/organizer')
//         }
//         else {
//             alert("Can't add event details")
//         }
//     }
//     catch (error) {
//         console.log(error.response?.data)
//     }
// }
async function createevent(event) {
    event.preventDefault()

    const formData = new FormData()

    formData.append('name', data.name)
    formData.append('description', data.description)
    formData.append('venue', data.venue)
    formData.append('date', data.date)
    formData.append('time', data.time)
    formData.append('price', data.price)
    formData.append('total', data.total)
    formData.append('available_seats', data.available_seats)

    if (data.image) {
        formData.append('image', data.image)
    }

    try {
          let res = await postevent(formData)
          console.log(res.data)
          navigate('/organizer')
      }
      catch (error) {
          console.log(error.response?.data)
      }
}

  return (
    <div>

      <div className="container w-50 mt-5 p-5 text-center">

        <h4 className="mb-3">Create New Event</h4>

        <form onSubmit={createevent}>

          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Event Name"
              onChange={(event) => { setdata({...data, 'name': event.target.value}) }} required />
          </div>

          <div className="mb-3">
            <textarea className="form-control" placeholder="Description"
              onChange={(event) => { setdata({...data, 'description': event.target.value}) }} required />
          </div>

          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Venue"
              onChange={(event) => { setdata({...data, 'venue': event.target.value}) }} required />
          </div>

          <div className="mb-3">
            <input type="date" className="form-control"
              onChange={(event) => { setdata({...data, 'date': event.target.value}) }} required />
          </div>

          <div className="mb-3">
            <input type="time" className="form-control"
              onChange={(event) => { setdata({...data, 'time': event.target.value}) }} required />
          </div>

          <div className="mb-3">
            <input type="number" className="form-control" placeholder="Ticket Price"
              onChange={(event) => { setdata({...data, 'price': event.target.value}) }} required />
          </div>

          <div className="mb-3">
            <input type="number" className="form-control" placeholder="Total Seats"
              onChange={(event) => { setdata({...data, 'total': event.target.value}) }} required />
          </div>

          <div className="mb-3">
            <input type="number" className="form-control" placeholder="Available Seats"
              onChange={(event) => { setdata({...data, 'available_seats': event.target.value}) }} required />
          </div>

          <div className="mb-3">
            <input type="file" className="form-control"
              onChange={(event) => { setdata({...data, 'image': event.target.files[0]}) }} />
          </div>

          <div className="mb-3">
            <input type="submit" className="form-control" value="Create Event" />
          </div>

        </form>
      </div>

    </div>
  )
}

export default Createevent

