
// import React, { useState } from 'react'
// import { useLocation, useNavigate } from 'react-router-dom'

// function Booking() {
//     const location = useLocation()
//     const navigate = useNavigate()

//     const event = location.state?.event
//     const [seats, setSeats] = useState(1)

//     if (!event) {
//         return (
//             <div className="booking-page">
//                 <div className="booking-card text-center">
//                     <h3>Event details not found</h3>
//                     <button className="booking-confirm-btn"
//                         onClick={() => navigate('/customer')}>
//                         Back to Events
//                     </button>
//                 </div>
//             </div>
//         )
//     }

//     const price = Number(event.price) || 0
//     const available = Number(event.available_seats) || 0
//     const total = price * seats

//     const increaseSeats = () => {
//         if (seats < available && seats < 10) {
//             setSeats(seats + 1)
//         }
//     }

//     const decreaseSeats = () => {
//         if (seats > 1) {
//             setSeats(seats - 1)
//         }
//     }

//     return (
//         <div className="booking-page">

//             <header className="booking-header">
//                 <h3>🎟 EventHub</h3>
//                 <span>Customer Portal</span>
//             </header>

//             <div className="booking-content">

//                 <button className="booking-back-link"
//                     onClick={() => navigate('/customer')}>
//                     ← Back to Event Details
//                 </button>

//                 <div className="booking-heading">
//                     <h1>Book Your Tickets</h1>
//                     <p>Choose your tickets and confirm your booking.</p>
//                 </div>

//                 <div className="booking-card">

//                     <h3 className="booking-section-title">
//                         Selected Event Summary
//                     </h3>

//                     <div className="selected-event-box">
//                         <h2>{event.name}</h2>
//                         <p>📅 {event.date}</p>
//                         <p>🕒 {event.time}</p>
//                         <p>📍 {event.venue}</p>
//                     </div>

//                     <div className="ticket-box">

//                         <div className="ticket-details">
//                             <h4>Standard Ticket</h4>
//                             <p>Ticket Price</p>
//                             <h3>₹{price.toLocaleString('en-IN')}</h3>
//                         </div>

//                         <span className="ticket-badge">Standard</span>

//                         <div className="quantity-row">
//                             <span>Number of Tickets</span>

//                             <div className="quantity-control">
//                                 <button
//                                     className="quantity-btn"
//                                     onClick={decreaseSeats}
//                                     disabled={seats <= 1}>
//                                     −
//                                 </button>

//                                 <strong>{seats}</strong>

//                                 <button
//                                     className="quantity-btn"
//                                     onClick={increaseSeats}
//                                     disabled={seats >= Math.min(available, 10)}>
//                                     +
//                                 </button>
//                             </div>
//                         </div>

//                         <p className="available-seat-text">
//                             {available} seats available
//                         </p>

//                     </div>

//                     <div className="booking-total">
//                         <span>Total Payable</span>
//                         <h2>₹{total.toLocaleString('en-IN')}</h2>
//                     </div>

//                     <button
//                         className="booking-confirm-btn"
//                         disabled={available === 0}
//                         onClick={() => navigate('/confirmbooking', {
//                             state: {
//                                 event: event,
//                                 seats: seats
//                             }
//                         })}>
//                         Confirm Booking →
//                     </button>

//                     {available === 0 && (
//                         <p className="text-danger text-center mt-2">
//                             No seats available
//                         </p>
//                     )}

//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Booking



import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getevents } from '../services/apicalls'

function Booking() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [event, setEvent] = useState(null)
    const [seats, setSeats] = useState(1)
    const [isLoading, setIsLoading] = useState(true)

    // Fetch Event Details

    async function fetchEvent() {

        try {
            const res = await getevents()

            const selectedEvent = res.data.find(
                item => String(item.id) === String(id)
            )

            setEvent(selectedEvent || null)
        }
        catch (error) {
            console.log(error.response?.data || error.message)
        }
        finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchEvent()
    }, [id])

    // Loading

    if (isLoading) {
        return (
            <div className="booking-page text-center">
                <h3>Loading Event Details...</h3>
            </div>
        )
    }

    // Event Not Found

    if (!event) {
        return (
            <div className="booking-page">

                <div className="booking-card text-center">

                    <h3>Event details not found</h3>

                    <button
                        className="booking-confirm-btn"
                        onClick={() => navigate('/customer')}
                    >
                        Back to Events
                    </button>

                </div>

            </div>
        )
    }

    // Variables

    const price = Number(event.price) || 0
    const available = Number(event.available_seats) || 0
    const total = price * seats

    // Increase Tickets

    const increaseSeats = () => {

        if (seats < available && seats < 10) {
            setSeats(seats + 1)
        }

    }

    // Decrease Tickets

    const decreaseSeats = () => {

        if (seats > 1) {
            setSeats(seats - 1)
        }

    }

    // Confirm Booking

    const confirmBooking = () => {

        navigate('/confirmbooking', {

            state: {
                event: event,
                seats: seats
            }

        })

    }

    return (

        <div className="booking-page">

            <header className="booking-header">

                <h3>🎟 EventHub</h3>

                <span>Customer Portal</span>

            </header>

            <div className="booking-content">

                <button
                    className="booking-back-link"
                    onClick={() => navigate('/customer')}
                >
                    ← Back to Event Details
                </button>

                <div className="booking-heading">

                    <h1>Book Your Tickets</h1>

                    <p>
                        Choose your tickets and confirm your booking.
                    </p>

                </div>

                <div className="booking-card">

                    <h3 className="booking-section-title">
                        Selected Event Summary
                    </h3>

                    {/* Event Details */}

                    <div className="selected-event-box">

                        <h2>{event.name}</h2>

                        <p>📅 {event.date}</p>

                        <p>🕒 {event.time}</p>

                        <p>📍 {event.venue}</p>

                    </div>

                    {/* Ticket Details */}

                    <div className="ticket-box">

                        <div className="ticket-details">

                            <h4>Standard Ticket</h4>

                            <p>Ticket Price</p>

                            <h3>
                                ₹{price.toLocaleString('en-IN')}
                            </h3>

                        </div>

                        <span className="ticket-badge">
                            Standard
                        </span>

                        {/* Quantity */}

                        <div className="quantity-row">

                            <span>Number of Tickets</span>

                            <div className="quantity-control">

                                <button
                                    className="quantity-btn"
                                    onClick={decreaseSeats}
                                    disabled={seats <= 1}
                                >
                                    −
                                </button>

                                <strong>{seats}</strong>

                                <button
                                    className="quantity-btn"
                                    onClick={increaseSeats}
                                    disabled={
                                        seats >= Math.min(available, 10)
                                    }
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        <p className="available-seat-text">
                            {available} seats available
                        </p>

                    </div>

                    {/* Total Amount */}

                    <div className="booking-total">

                        <span>Total Payable</span>

                        <h2>
                            ₹{total.toLocaleString('en-IN')}
                        </h2>

                    </div>

                    {/* Confirm Button */}

                    <button
                        className="booking-confirm-btn"
                        disabled={available === 0}
                        onClick={confirmBooking}
                    >
                        Confirm Booking →
                    </button>

                    {available === 0 && (

                        <p className="text-danger text-center mt-2">
                            No seats available
                        </p>

                    )}

                </div>

            </div>

        </div>

    )

}

export default Booking
