// import React, { useEffect, useState } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { getevent, updateevent } from '../services/apicalls'

// function Editevent() {

//     const navigate = useNavigate()
//     const { id } = useParams()

//     const [data, setdata] = useState({
//         name: '',
//         description: '',
//         venue: '',
//         date: '',
//         time: '',
//         price: '',
//         total: ''
//     })

//     async function fetchevent() {
//         let res = await getevent(id)
//         setdata(res.data)
//     }

//     async function updateeventdetails(event) {
//     event.preventDefault()

//     try {
//         let updatedData = { ...data }

//         delete updatedData.image

//         let res = await updateevent(id, updatedData)

//         if (res.status === 200 || res.status === 204) {
//             alert('Event Updated Successfully')
//             navigate('/organizer')
//         }

//     } catch (error) {
//         console.log("Update Error:", error.response.data)
//     }
// }

//     useEffect(() => {
//         fetchevent()
//     }, [id])

//     return (
//         <div className="edit-event-page">

//             <div className="edit-event-container">

//                 <div className="edit-event-header">
//                     <span className="edit-event-label">EVENT MANAGEMENT</span>
//                     <h2>Edit Event Details</h2>
//                     <p>Update your event information below.</p>
//                 </div>

//                 <form onSubmit={updateeventdetails}>

//                     <div className="edit-form-group">
//                         <label>Event Title</label>
//                         <input
//                             type="text"
//                             className="form-control"
//                             value={data.name || ''}
//                             onChange={(event) =>
//                                 setdata({ ...data, name: event.target.value })
//                             }
//                             placeholder="Enter event name"
//                             required
//                         />
//                     </div>

//                     <div className="edit-form-group">
//                         <label>Description</label>
//                         <textarea
//                             className="form-control"
//                             rows="4"
//                             value={data.description || ''}
//                             onChange={(event) =>
//                                 setdata({ ...data, description: event.target.value })
//                             }
//                             placeholder="Enter event description"
//                             required
//                         />
//                     </div>

//                     <div className="edit-form-group">
//                         <label>Venue Address</label>
//                         <input
//                             type="text"
//                             className="form-control"
//                             value={data.venue || ''}
//                             onChange={(event) =>
//                                 setdata({ ...data, venue: event.target.value })
//                             }
//                             placeholder="Enter venue"
//                             required
//                         />
//                     </div>

//                     <div className="edit-form-row">

//                         <div className="edit-form-group">
//                             <label>Event Date</label>
//                             <input
//                                 type="date"
//                                 className="form-control"
//                                 value={data.date || ''}
//                                 onChange={(event) =>
//                                     setdata({ ...data, date: event.target.value })
//                                 }
//                                 required
//                             />
//                         </div>

//                         <div className="edit-form-group">
//                             <label>Event Time</label>
//                             <input
//                                 type="time"
//                                 className="form-control"
//                                 value={data.time ? data.time.slice(0, 5) : ''}
//                                 onChange={(event) =>
//                                     setdata({ ...data, time: event.target.value })
//                                 }
//                                 required
//                             />
//                         </div>

//                     </div>

//                     <div className="edit-form-row">

//                         <div className="edit-form-group">
//                             <label>Ticket Price (₹)</label>
//                             <input
//                                 type="number"
//                                 className="form-control"
//                                 value={data.price ?? ''}
//                                 onChange={(event) =>
//                                     setdata({ ...data, price: event.target.value })
//                                 }
//                                 min="0"
//                                 required
//                             />
//                         </div>

//                         <div className="edit-form-group">
//                             <label>Total Seats</label>
//                             <input
//                                 type="number"
//                                 className="form-control"
//                                 value={data.total ?? ''}
//                                 onChange={(event) =>
//                                     setdata({ ...data, total: event.target.value })
//                                 }
//                                 min="1"
//                                 required
//                             />
//                         </div>

//                     </div>

//                     <div className="edit-event-actions">

//                         <button
//                             type="button"
//                             className="edit-cancel-btn"
//                             onClick={() => navigate(-1)}
//                         >
//                             Cancel
//                         </button>

//                         <button
//                             type="submit"
//                             className="edit-save-btn"
//                         >
//                             Save Changes
//                         </button>

//                     </div>

//                 </form>

//             </div>

//         </div>
//     )
// }

// export default Editevent


import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getevent, updateevent } from '../services/apicalls'

function Editevent() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [data, setdata] = useState({
        name: '',
        description: '',
        venue: '',
        date: '',
        time: '',
        price: '',
        total: '',
        available_seats: ''
    })

    async function fetchevent() {
        try {
            let res = await getevent(id)
            setdata(res.data)
        }
        catch (error) {
            console.log(error.response?.data)
        }
    }

    async function updateeventdetails(event) {
        event.preventDefault()

        if (Number(data.available_seats) > Number(data.total)) {
            alert('Available seats cannot exceed total seats')
            return
        }

        try {
            let updatedData = {
                name: data.name,
                description: data.description,
                venue: data.venue,
                date: data.date,
                time: data.time,
                price: data.price,
                total: data.total,
                available_seats: data.available_seats
            }

            let res = await updateevent(id, updatedData)

            if (res.status === 200 || res.status === 204) {
                alert('Event Updated Successfully')
                navigate('/organizer')
            }

        }
        catch (error) {
            console.log("Update Error:", error.response?.data)
            alert('Unable to update event')
        }
    }

    useEffect(() => {
        fetchevent()
    }, [id])

    return (
        <div className="edit-event-page">

            <div className="edit-event-container">

                <div className="edit-event-header">
                    <span className="edit-event-label">EVENT MANAGEMENT</span>
                    <h2>Edit Event Details</h2>
                    <p>Update your event information below.</p>
                </div>

                <form onSubmit={updateeventdetails}>

                    <div className="edit-form-group">
                        <label>Event Title</label>
                        <input
                            type="text"
                            className="form-control"
                            value={data.name || ''}
                            onChange={(event) =>
                                setdata({ ...data, name: event.target.value })
                            }
                            required
                        />
                    </div>

                    <div className="edit-form-group">
                        <label>Description</label>
                        <textarea
                            className="form-control"
                            rows="4"
                            value={data.description || ''}
                            onChange={(event) =>
                                setdata({ ...data, description: event.target.value })
                            }
                            required
                        />
                    </div>

                    <div className="edit-form-group">
                        <label>Venue Address</label>
                        <input
                            type="text"
                            className="form-control"
                            value={data.venue || ''}
                            onChange={(event) =>
                                setdata({ ...data, venue: event.target.value })
                            }
                            required
                        />
                    </div>

                    <div className="edit-form-row">

                        <div className="edit-form-group">
                            <label>Event Date</label>
                            <input
                                type="date"
                                className="form-control"
                                value={data.date || ''}
                                onChange={(event) =>
                                    setdata({ ...data, date: event.target.value })
                                }
                                required
                            />
                        </div>

                        <div className="edit-form-group">
                            <label>Event Time</label>
                            <input
                                type="time"
                                className="form-control"
                                value={data.time ? data.time.slice(0, 5) : ''}
                                onChange={(event) =>
                                    setdata({ ...data, time: event.target.value })
                                }
                                required
                            />
                        </div>

                    </div>

                    <div className="edit-form-row">

                        <div className="edit-form-group">
                            <label>Ticket Price (₹)</label>
                            <input
                                type="number"
                                className="form-control"
                                value={data.price ?? ''}
                                onChange={(event) =>
                                    setdata({ ...data, price: event.target.value })
                                }
                                min="0"
                                required
                            />
                        </div>

                        <div className="edit-form-group">
                            <label>Total Seats</label>
                            <input
                                type="number"
                                className="form-control"
                                value={data.total ?? ''}
                                onChange={(event) =>
                                    setdata({ ...data, total: event.target.value })
                                }
                                min="1"
                                required
                            />
                        </div>

                    </div>

                    <div className="edit-form-group">
                        <label>Available Seats</label>
                        <input
                            type="number"
                            className="form-control"
                            value={data.available_seats ?? ''}
                            onChange={(event) =>
                                setdata({
                                    ...data,
                                    available_seats: event.target.value
                                })
                            }
                            min="0"
                            max={data.total || undefined}
                            required
                        />
                    </div>

                    <div className="edit-event-actions">

                        <button
                            type="button"
                            className="edit-cancel-btn"
                            onClick={() => navigate(-1)}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="edit-save-btn"
                        >
                            Save Changes
                        </button>

                    </div>

                </form>

            </div>

        </div>
    )
}

export default Editevent
