
// import React from 'react'
// import { useLocation, useNavigate } from 'react-router-dom'

// function ViewTicket() {

//     const location = useLocation()
//     const navigate = useNavigate()

//     const booking = location.state?.booking
//     const event = location.state?.event

//     const orderId = location.state?.order_id || booking?.order_id || 'N/A'
//     // const paymentId = location.state?.payment_id || booking?.payment_id || 'N/A'

//     if (!booking || !event) {
//         return (
//             <div className="ticket-empty">
//                 <div className="ticket-empty-card">
//                     <h2>Ticket Not Found</h2>
//                     <p>Booking details are not available.</p>

//                     <button onClick={() => navigate('/mybookings')}>
//                         Back to My Bookings
//                     </button>
//                 </div>
//             </div>
//         )
//     }

//     const imageUrl = event.image
//         ? event.image.startsWith('http')
//             ? event.image
//             : `http://127.0.0.1:8000${event.image}`
//         : ''

//     return (
//         <div className="viewticket-page">

//             <div className="confirm-ticket-card">

//                 {/* SUCCESS HEADER */}

//                 <div className="confirm-ticket-header">

//                     <div className="confirm-ticket-check">
//                         ✓
//                     </div>

//                     <div>
//                         <h1>Payment Verified & Booking Confirmed</h1>
//                         <p>Your ticket has been issued successfully.</p>
//                     </div>

//                     <span className="confirm-ticket-badge">
//                         ✓ Booking Confirmed
//                     </span>

//                 </div>

//                 {/* EVENT IMAGE */}

//                 {imageUrl && (
//                     <div className="confirm-ticket-image">
//                         <img src={imageUrl} alt={event.name} />
//                     </div>
//                 )}

//                 {/* BOOKING SUMMARY */}

//                 <div className="confirm-ticket-body">

//                     <h2 className="confirm-ticket-section-title">
//                         ▣ Booking & Ticket Summary
//                     </h2>

//                     <div className="confirm-ticket-details">

//                         <div className="confirm-ticket-detail">
//                             <span>Customer Name</span>
//                             <strong>{booking.user || 'Customer'}</strong>
//                         </div>

//                         <div className="confirm-ticket-detail">
//                             <span>Booking ID</span>
//                             <strong>#{booking.id}</strong>
//                         </div>

//                         <div className="confirm-ticket-detail">
//                             <span>Event Name</span>
//                             <strong>{event.name}</strong>
//                         </div>

//                         <div className="confirm-ticket-detail">
//                             <span>Date & Time</span>
//                             <strong>
//                                 {event.date || 'N/A'} | {event.time || 'N/A'}
//                             </strong>
//                         </div>

//                         <div className="confirm-ticket-detail">
//                             <span>Venue</span>
//                             <strong>{event.venue || 'N/A'}</strong>
//                         </div>

//                         <div className="confirm-ticket-detail">
//                             <span>Ticket Type & Quantity</span>
//                             <strong>Standard | {booking.seats} Ticket(s)</strong>
//                         </div>

//                     </div>

//                     {/* TOTAL AMOUNT */}

//                     <div className="confirm-ticket-total">
//                         <span>Total Amount</span>
//                         <strong>₹{booking.amount}</strong>
//                     </div>

//                     {/* TICKET CODE */}

//                     <div className="confirm-ticket-code-box">
//                         <span>YOUR TICKET CODE</span>
//                         <h2>{booking.ticket_code || 'N/A'}</h2>
//                     </div>

//                     {/* PAYMENT DETAILS */}

//                     <div className="confirm-ticket-payment-details">

//                         <div className="confirm-ticket-detail">
//                             <span>Razorpay Order ID</span>
//                             <strong>{orderId}</strong>
//                         </div>

//                         {/* <div className="confirm-ticket-detail">
//                             <span>Razorpay Payment ID</span>
//                             <strong>{paymentId}</strong>
//                         </div> */}

//                     </div>

//                     {/* PAYMENT STATUS */}

//                     <div className="confirm-ticket-payment">

//                         <div className="confirm-ticket-payment-icon">
//                             ✓
//                         </div>

//                         <div>
//                             <strong>Payment Completed</strong>
//                             <p>Your payment has been successfully received.</p>
//                         </div>

//                         <span className="confirm-ticket-verified">
//                             Verified
//                         </span>

//                     </div>

//                 </div>

//                 {/* FOOTER */}

//                 <div className="confirm-ticket-footer">

//                     <p>Thank you for booking with us!</p>
//                     <span>We look forward to seeing you at the event.</span>

//                     <div className="confirm-ticket-buttons">

//                         <button
//                             className="confirm-ticket-back"
//                             onClick={() => navigate('/mybookings')}
//                         >
//                             ← Back to My Bookings
//                         </button>

//                         <button
//                             className="confirm-ticket-print"
//                             onClick={() => window.print()}
//                         >
//                             Print Ticket
//                         </button>

//                     </div>

//                 </div>

//             </div>

//         </div>
//     )
// }

// export default ViewTicket


import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function ViewTicket() {

    const location = useLocation()
    const navigate = useNavigate()

    const booking = location.state?.booking
    const event = location.state?.event

    const orderId = location.state?.order_id || booking?.order_id || 'N/A'

    const customerName =
        typeof booking?.user === 'object'
            ? booking.user?.username || booking.user?.first_name || 'Customer'
            : booking?.user || 'Customer'

    if (!booking || !event) {

        return (

            <div className="ticket-empty">

                <div className="ticket-empty-card">

                    <h2>Ticket Not Found</h2>

                    <p>Booking details are not available.</p>

                    <button onClick={() => navigate('/mybookings')}>
                        Back to My Bookings
                    </button>

                </div>

            </div>

        )

    }

    if (booking.status !== 'completed') {

        return (

            <div className="ticket-empty">

                <div className="ticket-empty-card">

                    <h2>Ticket Not Available</h2>

                    <p>This booking is not confirmed yet.</p>

                    <button onClick={() => navigate('/mybookings')}>
                        Back to My Bookings
                    </button>

                </div>

            </div>

        )

    }

    const imageUrl = event.image
        ? event.image.startsWith('http')
            ? event.image
            : `http://127.0.0.1:8000${event.image}`
        : ''

    return (

        <div className="viewticket-page">

            <div className="confirm-ticket-card">

                {/* SUCCESS HEADER */}

                <div className="confirm-ticket-header">

                    <div className="confirm-ticket-check">
                        ✓
                    </div>

                    <div>
                        <h1>Payment Verified & Booking Confirmed</h1>
                        <p>Your ticket has been issued successfully.</p>
                    </div>

                    <span className="confirm-ticket-badge">
                        ✓ Booking Confirmed
                    </span>

                </div>

                {/* EVENT IMAGE */}

                {imageUrl && (

                    <div className="confirm-ticket-image">

                        <img src={imageUrl} alt={event.name} />

                    </div>

                )}

                {/* BOOKING SUMMARY */}

                <div className="confirm-ticket-body">

                    <h2 className="confirm-ticket-section-title">
                        ▣ Booking & Ticket Summary
                    </h2>

                    <div className="confirm-ticket-details">

                        <div className="confirm-ticket-detail">
                            <span>Customer Name</span>
                            <strong>{customerName}</strong>
                        </div>

                        <div className="confirm-ticket-detail">
                            <span>Booking ID</span>
                            <strong>#{booking.id}</strong>
                        </div>

                        <div className="confirm-ticket-detail">
                            <span>Event Name</span>
                            <strong>{event.name}</strong>
                        </div>

                        <div className="confirm-ticket-detail">
                            <span>Date & Time</span>
                            <strong>
                                {event.date || 'N/A'} | {event.time || 'N/A'}
                            </strong>
                        </div>

                        <div className="confirm-ticket-detail">
                            <span>Venue</span>
                            <strong>{event.venue || 'N/A'}</strong>
                        </div>

                        <div className="confirm-ticket-detail">
                            <span>Ticket Type & Quantity</span>
                            <strong>
                                Standard | {booking.seats ?? 'N/A'} Ticket(s)
                            </strong>
                        </div>

                    </div>

                    {/* TOTAL AMOUNT */}

                    <div className="confirm-ticket-total">

                        <span>Total Amount</span>

                        <strong>
                            ₹{booking.amount ?? 0}
                        </strong>

                    </div>

                    {/* TICKET CODE */}

                    <div className="confirm-ticket-code-box">

                        <span>YOUR TICKET CODE</span>

                        <h2>{booking.ticket_code || 'N/A'}</h2>

                    </div>

                    {/* PAYMENT DETAILS */}

                    <div className="confirm-ticket-payment-details">

                        <div className="confirm-ticket-detail">

                            <span>Razorpay Order ID</span>

                            <strong>{orderId}</strong>

                        </div>

                    </div>

                    {/* PAYMENT STATUS */}

                    <div className="confirm-ticket-payment">

                        <div className="confirm-ticket-payment-icon">
                            ✓
                        </div>

                        <div>
                            <strong>Payment Completed</strong>
                            <p>Your payment has been successfully received.</p>
                        </div>

                        <span className="confirm-ticket-verified">
                            Verified
                        </span>

                    </div>

                </div>

                {/* FOOTER */}

                <div className="confirm-ticket-footer">

                    <p>Thank you for booking with us!</p>

                    <span>
                        We look forward to seeing you at the event.
                    </span>

                    <div className="confirm-ticket-buttons">

                        <button
                            className="confirm-ticket-back"
                            onClick={() => navigate('/mybookings')}
                        >
                            ← Back to My Bookings
                        </button>

                        <button
                            className="confirm-ticket-print"
                            onClick={() => window.print()}
                        >
                            Print Ticket
                        </button>

                    </div>

                </div>

            </div>

        </div>

    )

}

export default ViewTicket
