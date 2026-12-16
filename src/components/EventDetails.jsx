
// import React from 'react'
// import { useLocation, useNavigate } from 'react-router-dom'

// function EventDetails() {

//     const location = useLocation()
//     const navigate = useNavigate()

//     const { event } = location.state || {}

//     if (!event) {
//         return (
//             <div className="container py-5">
//                 <h3>Event details not found</h3>
//                 <button onClick={() => navigate('/customer')}>
//                     Back to Events
//                 </button>
//             </div>
//         )
//     }

//     const imageUrl = event.image?.startsWith('http')
//         ? event.image
//         : `http://127.0.0.1:8000${event.image}`

//     return (
//         <div className="container py-5">

//             <div className="card shadow border-0">

//                 <img
//                     src={imageUrl}
//                     alt={event.name}
//                     style={{
//                         width: '100%',
//                         height: '350px',
//                         objectFit: 'cover'
//                     }}
//                 />

//                 <div className="card-body p-4">

//                     <h2 className="text-primary">{event.name}</h2>

//                     <p>{event.description}</p>

//                     <hr />

//                     <p>📅 Date: {event.date}</p>
//                     <p>🕒 Time: {event.time}</p>
//                     <p>📍 Venue: {event.venue}</p>

//                     <h4 className="text-primary">
//                         Ticket Price: ₹{event.price}
//                     </h4>

//                     <p>
//                         Available Seats: {event.available_seats}
//                     </p>

//                     <button
//                         className="btn btn-outline-secondary me-2"
//                         onClick={() => navigate('/customer')}
//                     >
//                         Back
//                     </button>

//                     <button
//                         className="btn btn-primary"
//                         onClick={() => navigate('/booking', {
//                             state: { event }
//                         })}
//                     >
//                         Continue Booking →
//                     </button>

//                 </div>
//             </div>
//         </div>
//     )
// }

// export default EventDetails



import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function EventDetails() {

    const location = useLocation()
    const navigate = useNavigate()

    const { event } = location.state || {}

    if (!event) {
        return (
            <div className="container py-5">
                <h3>Event details not found</h3>
                <button
                    className="btn btn-primary"
                    onClick={() => navigate('/customer')}
                >
                    Back to Events
                </button>
            </div>
        )
    }

    const imageUrl = event.image
        ? event.image.startsWith('http')
            ? event.image
            : `http://127.0.0.1:8000${event.image}`
        : ''

    return (
        <div className="container py-5">

            <div className="card shadow border-0">

                {imageUrl && (
                    <img
                        src={imageUrl}
                        alt={event.name}
                        style={{
                            width: '100%',
                            height: '350px',
                            objectFit: 'cover'
                        }}
                    />
                )}

                <div className="card-body p-4">

                    <h2 className="text-primary">{event.name}</h2>

                    <p>{event.description}</p>

                    <hr />

                    <p>📅 Date: {event.date}</p>
                    <p>🕒 Time: {event.time}</p>
                    <p>📍 Venue: {event.venue}</p>

                    <h4 className="text-primary">
                        Ticket Price: ₹{event.price}
                    </h4>

                    <p>
                        Available Seats: {event.available_seats}
                    </p>

                    <button
                        className="btn btn-outline-secondary me-2"
                        onClick={() => navigate('/customer')}
                    >
                        Back
                    </button>

                    <button
                        className="btn btn-primary"
                        disabled={Number(event.available_seats) <= 0}
                        onClick={() => navigate(`/booking/${event.id}`)}
                    >
                        {Number(event.available_seats) <= 0
                            ? 'Sold Out'
                            : 'Continue Booking →'}
                    </button>

                </div>
            </div>
        </div>
    )
}

export default EventDetails
