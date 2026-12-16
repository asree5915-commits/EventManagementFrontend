
// import React, { useEffect, useState } from 'react'
// import { useLocation, useNavigate } from 'react-router-dom'
// import { getmybookings } from '../services/apicalls'

// function PaymentSuccess() {

//     const location = useLocation()
//     const navigate = useNavigate()

//     const { booking, event, payment_id } = location.state || {}

//     const [data, setData] = useState(null)

//     useEffect(() => {
//         getmybookings().then(res => {
//             let bookingdata = res.data.find(item => item.id === booking?.id)
//             setData(bookingdata)
//         })
//     }, [])

//     return (
//         <div className="container mt-5 mb-5">
//             <div className="card shadow p-4 mx-auto" style={{ maxWidth: '650px' }}>

//                 <div className="text-center mb-4">

//                     <div
//                         className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center mx-auto mb-3"
//                         style={{ width: '80px', height: '80px', fontSize: '40px' }}
//                     >
//                         ✓
//                     </div>

//                     <h2 className="text-success">Payment Successful!</h2>

//                     <p className="text-muted">
//                         Your payment has been completed and your booking is confirmed.
//                     </p>

//                 </div>

//                 <hr />

//                 <h4 className="mb-3">Booking Details</h4>

//                 <p><strong>Event Name:</strong> {event?.name || 'N/A'}</p>

//                 <p><strong>Booking ID:</strong> {booking?.id || 'N/A'}</p>

//                 <p><strong>Payment ID:</strong> {payment_id || 'N/A'}</p>

//                 <p>
//                     <strong>Ticket Code:</strong>{' '}
//                     {data?.ticket_code || 'Loading...'}
//                 </p>

//                 <p><strong>Seats:</strong> {data?.seats ?? booking?.seats ?? 'N/A'}</p>

//                 <p><strong>Amount Paid:</strong> ₹{data?.amount ?? booking?.amount ?? 0}</p>

//                 <p>
//                     <strong>Status:</strong>{' '}
//                     <span className="badge bg-success">
//                         {data?.status || booking?.status || 'completed'}
//                     </span>
//                 </p>

//                 <hr />

//                 <div className="text-center">

//                     <button
//                         className="btn btn-primary px-4"
//                         onClick={() => navigate('/mybookings')}
//                     >
//                         Go to My Bookings
//                     </button>

//                 </div>

//             </div>
//         </div>
//     )
// }

// export default PaymentSuccess


import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getmybookings } from '../services/apicalls'

function PaymentSuccess() {

    const location = useLocation()
    const navigate = useNavigate()

    const { booking, event, payment_id } = location.state || {}

    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)

    // FETCH BOOKING DETAILS
    useEffect(() => {

        async function fetchBooking() {

            try {

                const res = await getmybookings()

                const bookingdata = res.data.find(
                    item => item.id === booking?.id
                )

                setData(bookingdata || null)

            } catch (error) {

                console.log(error)

            } finally {

                setLoading(false)

            }

        }

        if (booking?.id) {
            fetchBooking()
        } else {
            setLoading(false)
        }

    }, [booking?.id])

    // CHECK BOOKING DETAILS
    if (!booking) {

        return (

            <div className="container mt-5 text-center">

                <h2>Payment Details Not Found</h2>

                <button
                    className="btn btn-primary mt-3"
                    onClick={() => navigate('/mybookings')}
                >
                    Go to My Bookings
                </button>

            </div>

        )

    }

    return (

        <div className="container mt-5 mb-5">

            <div className="card shadow p-4 mx-auto" style={{ maxWidth: '650px' }}>

                <div className="text-center mb-4">

                    <div
                        className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                        style={{ width: '80px', height: '80px', fontSize: '40px' }}
                    >
                        ✓
                    </div>

                    <h2 className="text-success">
                        Payment Successful!
                    </h2>

                    <p className="text-muted">
                        Your payment has been completed and your booking is confirmed.
                    </p>

                </div>

                <hr />

                <h4 className="mb-3">Booking Details</h4>

                <p>
                    <strong>Event Name:</strong> {event?.name || 'N/A'}
                </p>

                <p>
                    <strong>Booking ID:</strong> {booking.id}
                </p>

                <p>
                    <strong>Payment ID:</strong> {payment_id || 'N/A'}
                </p>

                <p>
                    <strong>Ticket Code:</strong>{' '}
                    {loading
                        ? 'Loading...'
                        : data?.ticket_code || 'Not available'}
                </p>

                <p>
                    <strong>Seats:</strong>{' '}
                    {data?.seats ?? booking?.seats ?? 'N/A'}
                </p>

                <p>
                    <strong>Amount Paid:</strong> ₹
                    {data?.amount ?? booking?.amount ?? 0}
                </p>

                <p>
                    <strong>Status:</strong>{' '}
                    <span className="badge bg-success">
                        {data?.status || booking?.status || 'completed'}
                    </span>
                </p>

                <hr />

                <div className="text-center">

                    <button
                        className="btn btn-primary px-4"
                        onClick={() => navigate('/mybookings')}
                    >
                        Go to My Bookings
                    </button>

                </div>

            </div>

        </div>

    )

}

export default PaymentSuccess
