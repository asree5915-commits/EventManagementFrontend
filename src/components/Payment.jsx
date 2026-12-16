

// import React, { useEffect, useState } from 'react'
// import { useLocation, useNavigate } from 'react-router-dom'
// import { verifypayment, getusers } from '../services/apicalls'

// function Payment() {

//     const location = useLocation()
//     const navigate = useNavigate()

//     const { booking, event, seats, razorpay_key } = location.state || {}

//     const [user, setUser] = useState(null)
//     // const [data, setData] = useState(null)

//     const selectedSeats = seats ?? booking?.seats ?? 0
//     const amount = booking?.amount ?? (event?.price * selectedSeats)

//     useEffect(() => {
//         getusers().then(res => {
//             setUser(res.data)
//         })
//     }, [])

//     const copyOrderId = () => {
//         navigator.clipboard.writeText(booking.order_id)
//         alert('Order ID copied!')
//     }
    
//     const handlePayment = (e) => {
//         e.preventDefault();

//         // if (!data) return;

//         const options = {
//             key: razorpay_key,
//             amount: booking.amount * 100,
//             currency: "INR",
//             name: "EventHub",
//             description: `Booking #${booking.id}`,
//             order_id: booking.order_id,

//             handler: async function (response) {
//                 try {
//                     const verifyResponse = await verifypayment({
//                         booking_id: booking.id,
//                         razorpay_payment_id: response.razorpay_payment_id,
//                         razorpay_order_id: response.razorpay_order_id,
//                         razorpay_signature: response.razorpay_signature
//                     })

//                     navigate('/paymentsuccess', {
//                         state: {
//                             booking: booking,
//                             event: event,
//                             payment_id: response.razorpay_payment_id
//                         }
//                     })

//                 } catch (error) {
//                     console.error("Verification failed:", error);
//                     alert("Payment verification failed on server.");
//                 }
//             },

//             prefill: {
//                 name: user?.username,
//                 email: user?.email,
//                 contact: user?.phone,
//             },

//             notes: {
//                 address: "Razorpay Corporate Office",
//             },

//             theme: {
//                 color: "#3399cc",
//             },
//         };

//         const rzp1 = new window.Razorpay(options);

//         rzp1.on("payment.failed", function (response) {
//             alert(response.error.description);
//         });

//         rzp1.open();
//     };

//     if (!booking || !event) {
//         return (
//             <div className="payment-page">
//                 <h2>Payment Details Not Found</h2>
//                 <button onClick={() => navigate('/mybookings')}>
//                     Back to My Bookings
//                 </button>
//             </div>
//         )
//     }

//     return (
//         <div className="payment-page">

//             <div className="payment-header">
//                 <h2>Complete Your Payment</h2>
//                 <p>Review Your Selected Tickets</p>
//                 <span>
//                     Check your booking details before making payment.
//                 </span>
//             </div>

//             <div className="payment-summary-card">

//                 <h3>Your Selected Booking</h3>

//                 <div className="payment-row">
//                     <span>Event Name</span>
//                     <strong>{event.name}</strong>
//                 </div>

//                 <div className="payment-row">
//                     <span>Date</span>
//                     <strong>{event.date}</strong>
//                 </div>

//                 <div className="payment-row">
//                     <span>Time</span>
//                     <strong>{event.time}</strong>
//                 </div>

//                 <div className="payment-row">
//                     <span>Venue</span>
//                     <strong>{event.venue}</strong>
//                 </div>

//                 <div className="payment-row">
//                     <span>Ticket Type</span>
//                     <strong>Standard Ticket</strong>
//                 </div>

//                 <div className="payment-row">
//                     <span>Number of Tickets</span>
//                     <strong>{selectedSeats}</strong>
//                 </div>

//                 <div className="payment-row">
//                     <span>Booking ID</span>
//                     <strong>#{booking.id}</strong>
//                 </div>

//                 <div className="payment-total">
//                     <div>
//                         <p>Total Amount to Pay</p>
//                         <h2>₹{amount}</h2>
//                     </div>
//                     <span>Inclusive of all taxes</span>
//                 </div>

//             </div>

//             <div className="payment-order-card">

//                 <p>RAZORPAY ORDER ID</p>
//                 <small>Currency: INR</small>

//                 <div className="payment-order-id">
//                     <strong>{booking.order_id || 'Order ID not available'}</strong>

//                     <button
//                         onClick={copyOrderId}
//                         disabled={!booking.order_id}
//                     >
//                         Copy
//                     </button>
//                 </div>

//             </div>

//             <div className="payment-secure-card">
//                 <h3>🔒 Razorpay Secure Checkout</h3>
//                 <p>256-bit SSL encrypted payment session</p>
//                 <span>Status: Order Ready</span>
//             </div>

//             <button
//                 className="razorpay-pay-btn"
//                 onClick={handlePayment}
//             >
//                 Pay Now Razorpay
//     </button>

//             <div className="payment-footer">
//                 Events · Memories · Forever
//             </div>

//         </div>
//     )
// }

// export default Payment


import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { verifypayment, getusers } from '../services/apicalls'

function Payment() {

    const location = useLocation()
    const navigate = useNavigate()

    const { booking, event, seats, razorpay_key } = location.state || {}

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(false)

    const selectedSeats = seats ?? booking?.seats ?? 0
    const amount = booking?.amount ?? (event?.price * selectedSeats)

    // FETCH USER DETAILS
    useEffect(() => {

        async function fetchUser() {
            try {
                const res = await getusers()
                setUser(res.data)
            } catch (error) {
                console.log(error)
            }
        }

        fetchUser()

    }, [])

    // COPY ORDER ID
    const copyOrderId = () => {

        if (booking?.order_id) {
            navigator.clipboard.writeText(booking.order_id)
            alert('Order ID copied!')
        }

    }

    // HANDLE PAYMENT
    const handlePayment = (e) => {

        e.preventDefault()

        if (!booking || !event) {
            alert('Booking details not found')
            return
        }

        if (!razorpay_key || !booking.order_id) {
            alert('Payment details are missing')
            return
        }

        if (loading) return

        setLoading(true)

        const options = {

            key: razorpay_key,
            amount: booking.amount * 100,
            currency: "INR",
            name: "EventHub",
            description: `Booking #${booking.id}`,
            order_id: booking.order_id,

            handler: async function (response) {

                try {

                    await verifypayment({

                        booking_id: booking.id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_signature: response.razorpay_signature

                    })

                    navigate('/paymentsuccess', {

                        state: {
                            booking: booking,
                            event: event,
                            payment_id: response.razorpay_payment_id
                        }

                    })

                } catch (error) {

                    console.error("Verification failed:", error)

                    alert(
                        error.response?.data?.detail ||
                        error.response?.data?.msg ||
                        error.response?.data?.message ||
                        "Payment verification failed on server."
                    )

                    setLoading(false)

                }

            },

            prefill: {

                name: user?.username,
                email: user?.email,
                contact: user?.phone,

            },

            notes: {
                address: "Razorpay Corporate Office",
            },

            theme: {
                color: "#3399cc",
            },

            modal: {
                ondismiss: function () {
                    setLoading(false)
                }
            }

        }

        try {

            const rzp1 = new window.Razorpay(options)

            rzp1.on("payment.failed", function (response) {

                alert(response.error.description)
                setLoading(false)

            })

            rzp1.open()

        } catch (error) {

            console.log(error)
            alert('Unable to open Razorpay checkout')
            setLoading(false)

        }

    }

    // CHECK BOOKING DETAILS
    if (!booking || !event) {

        return (

            <div className="payment-page">

                <h2>Payment Details Not Found</h2>

                <button onClick={() => navigate('/mybookings')}>
                    Back to My Bookings
                </button>

            </div>

        )

    }

    return (

        <div className="payment-page">

            <div className="payment-header">

                <h2>Complete Your Payment</h2>

                <p>Review Your Selected Tickets</p>

                <span>
                    Check your booking details before making payment.
                </span>

            </div>

            <div className="payment-summary-card">

                <h3>Your Selected Booking</h3>

                <div className="payment-row">
                    <span>Event Name</span>
                    <strong>{event.name}</strong>
                </div>

                <div className="payment-row">
                    <span>Date</span>
                    <strong>{event.date}</strong>
                </div>

                <div className="payment-row">
                    <span>Time</span>
                    <strong>{event.time}</strong>
                </div>

                <div className="payment-row">
                    <span>Venue</span>
                    <strong>{event.venue}</strong>
                </div>

                <div className="payment-row">
                    <span>Ticket Type</span>
                    <strong>Standard Ticket</strong>
                </div>

                <div className="payment-row">
                    <span>Number of Tickets</span>
                    <strong>{selectedSeats}</strong>
                </div>

                <div className="payment-row">
                    <span>Booking ID</span>
                    <strong>#{booking.id}</strong>
                </div>

                <div className="payment-total">

                    <div>
                        <p>Total Amount to Pay</p>
                        <h2>₹{amount}</h2>
                    </div>

                    <span>Inclusive of all taxes</span>

                </div>

            </div>

            <div className="payment-order-card">

                <p>RAZORPAY ORDER ID</p>

                <small>Currency: INR</small>

                <div className="payment-order-id">

                    <strong>
                        {booking.order_id || 'Order ID not available'}
                    </strong>

                    <button
                        onClick={copyOrderId}
                        disabled={!booking.order_id}
                    >
                        Copy
                    </button>

                </div>

            </div>

            <div className="payment-secure-card">

                <h3>🔒 Razorpay Secure Checkout</h3>

                <p>256-bit SSL encrypted payment session</p>

                <span>Status: Order Ready</span>

            </div>

            <button
                className="razorpay-pay-btn"
                onClick={handlePayment}
                disabled={loading}
            >
                {loading ? 'Processing...' : 'Pay Now Razorpay'}
            </button>

            <div className="payment-footer">
                Events · Memories · Forever
            </div>

        </div>

    )

}

export default Payment
