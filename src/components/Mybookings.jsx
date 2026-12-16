
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    getmybookings,
    getevents,
    bookingpayment,
    cancelbooking,
    deletebooking
} from '../services/apicalls'

function MyBookings() {

    const navigate = useNavigate()
    const [bookings, setBookings] = useState([])
    const [activeFilter, setActiveFilter] = useState('all')

    // FETCH BOOKINGS
    useEffect(() => {

        async function fetchBookings() {
            try {
                const bookingRes = await getmybookings()
                const eventRes = await getevents()

                const updatedBookings = bookingRes.data.map((booking) => {

                    const event = eventRes.data.find(
                        (item) => item.id === booking.event
                    )

                    return {
                        ...booking,
                        event_name: event?.name || 'Event',
                        event_date: event?.date || '',
                        event_time: event?.time || '',
                        event_venue: event?.venue || '',
                        event_image: event?.image || ''
                    }
                })

                updatedBookings.sort((a, b) => b.id - a.id)
                setBookings(updatedBookings)

            } catch (error) {
                console.log(error)
            }
        }

        fetchBookings()

    }, [])

    // FILTER BOOKINGS
    const filteredBookings = bookings.filter((booking) => {
        if (activeFilter === 'all') return true
        return booking.status === activeFilter
    })

    // DELETE BOOKING
    const handleDelete = async (id) => {

        if (window.confirm('Are you sure you want to delete this booking?')) {
            try {
                const res = await deletebooking(id)
                alert(res.data.msg)

                setBookings(prev =>
                    prev.filter(item => item.id !== id)
                )

            } catch (error) {
                console.log(error)
                alert('Unable to delete booking')
            }
        }
    }

    // FILTER TABS
    const filterTabs = [
        { label: 'All', value: 'all' },
        { label: 'Pending', value: 'pending' },
        { label: 'Confirmed', value: 'completed' },
        { label: 'Expired', value: 'expired' },
        { label: 'Cancelled', value: 'cancelled' },
        { label: 'Refund Initiated', value: 'refund_initiated' }
    ]

    return (

        <div className="mybookings-page">

            {/* HEADER */}

            <div className="mybookings-header">

                <div>
                    <h2>🎟 My Bookings</h2>
                    <p>Your event tickets and booking details</p>
                </div>

            </div>

            {/* FILTER TABS */}

            <div className="mybooking-filter-tabs">

                {filterTabs.map((tab) => (

                    <button
                        key={tab.value}
                        className={activeFilter === tab.value ? 'active' : ''}
                        onClick={() => setActiveFilter(tab.value)}
                    >
                        {tab.label}

                        <span className="filter-count">
                            {tab.value === 'all'
                                ? bookings.length
                                : bookings.filter(
                                    booking => booking.status === tab.value
                                ).length}
                        </span>

                    </button>

                ))}

            </div>

            {/* NO BOOKINGS */}

            {bookings.length === 0 ? (

                <div className="mybookings-empty">

                    <h2>No Bookings Found</h2>
                    <p>Please book an event first.</p>

                    <button onClick={() => navigate('/customer')}>
                        Browse Events
                    </button>

                </div>

            ) : filteredBookings.length === 0 ? (

                <div className="mybookings-empty">

                    <h2>No {activeFilter.replace('_', ' ')} Bookings</h2>
                    <p>No bookings found under this status.</p>

                </div>

            ) : (

                filteredBookings.map((booking) => (

                    <div className="mybooking-card" key={booking.id}>

                        {/* EVENT DETAILS */}

                        <div className="mybooking-card-left">

                            <div className="mybooking-event-image">

                                {booking.event_image ? (

                                    <img
                                        src={
                                            booking.event_image.startsWith('http')
                                                ? booking.event_image
                                                : `http://127.0.0.1:8000${booking.event_image}`
                                        }
                                        alt={booking.event_name}
                                    />

                                ) : (

                                    <span>🎉</span>

                                )}

                            </div>

                            <div className="mybooking-event-info">

                                <h2>{booking.event_name}</h2>

                                <p>📅 {booking.event_date}</p>

                                <p>🕒 {booking.event_time}</p>

                                <p>📍 {booking.event_venue}</p>

                                <div className="mybooking-ticket-info">

                                    <span>
                                        🎟 {booking.seats} Ticket(s)
                                    </span>

                                    <span>
                                        Booking ID: #{booking.id}
                                    </span>

                                </div>

                                <h3>₹{booking.amount}</h3>

                            </div>

                        </div>

                        {/* STATUS AND ACTIONS */}

                        <div className="mybooking-card-right">

                            <span className={`mybooking-status status-${booking.status}`}>
                                ● {booking.status.replace('_', ' ')}
                            </span>

                            {/* COMPLETED */}

                            {booking.status === 'completed' && (

                                <p className="text-success">
                                    Payment Completed ✓
                                </p>

                            )}

                            {/* PENDING */}

                            {booking.status === 'pending' && (

                                <p>
                                    Payment is required to confirm your booking.
                                </p>

                            )}

                            {/* CANCELLED */}

                            {booking.status === 'cancelled' && (

                                <p className="text-danger">
                                    Booking Cancelled
                                </p>

                            )}

                            {/* EXPIRED */}

                            {booking.status === 'expired' && (

                                <p className="text-danger">
                                    Payment time expired
                                </p>

                            )}

                            {/* REFUND INITIATED */}

                            {booking.status === 'refund_initiated' && (

                                <div className="refund-status-box">

                                    <span className="refund-badge">
                                        ↻ Refund Initiated
                                    </span>

                                    <p className="refund-message">
                                        Refund in progress as per system history
                                    </p>

                                    <small>
                                        Order: {booking.order_id || 'N/A'}
                                    </small>

                                </div>

                            )}

                            {/* PENDING BUTTONS */}

                            {booking.status === 'pending' && (

                                <div className="mybooking-actions">

                                    {/* PAYMENT */}

                                    <button
                                        className="mybooking-payment-btn"
                                        onClick={async () => {

                                            try {

                                                const paymentRes =
                                                    await bookingpayment(booking.id)

                                                navigate('/payment', {
                                                    state: {
                                                        booking: paymentRes.data.booking_info,

                                                        event: {
                                                            name: booking.event_name,
                                                            date: booking.event_date,
                                                            time: booking.event_time,
                                                            venue: booking.event_venue,
                                                            image: booking.event_image,
                                                            price: booking.amount / booking.seats
                                                        },

                                                        seats: booking.seats,

                                                        razorpay_key:
                                                            paymentRes.data.razorpay_key
                                                    }
                                                })

                                            } catch (error) {

                                                console.log(error.response)

                                                alert(
                                                    error.response?.data?.detail ||
                                                    error.response?.data?.msg ||
                                                    error.response?.data?.message ||
                                                    error.message
                                                )

                                            }
                                        }}
                                    >
                                        Proceed to Payment →
                                    </button>

                                    {/* CANCEL */}

                                    <button
                                        className="mybooking-cancel-btn"
                                        onClick={async () => {

                                            if (window.confirm(
                                                'Are you sure you want to cancel this booking?'
                                            )) {

                                                try {

                                                    const res =
                                                        await cancelbooking(booking.id)

                                                    alert(res.data.msg)

                                                    setBookings(prev =>
                                                        prev.map(item =>
                                                            item.id === booking.id
                                                                ? {
                                                                    ...item,
                                                                    status: 'cancelled'
                                                                }
                                                                : item
                                                        )
                                                    )

                                                } catch (error) {

                                                    console.log(error)
                                                    alert('Unable to cancel booking')

                                                }
                                            }
                                        }}
                                    >
                                        Cancel Booking
                                    </button>

                                    {/* DELETE */}

                                    <button
                                        className="mybooking-delete-btn"
                                        onClick={() => handleDelete(booking.id)}
                                    >
                                        Delete Booking
                                    </button>

                                </div>

                            )}

                            {/* COMPLETED BUTTONS */}

                            {booking.status === 'completed' && (

                                <div className="mybooking-actions">

                                    {/* VIEW TICKET */}

                                    <button
                                        className="mybooking-ticket-btn"
                                        onClick={() => {

                                            navigate('/viewticket', {
                                                state: {
                                                    booking: booking,

                                                    event: {
                                                        name: booking.event_name,
                                                        date: booking.event_date,
                                                        time: booking.event_time,
                                                        venue: booking.event_venue,
                                                        image: booking.event_image
                                                    }
                                                }
                                            })

                                        }}
                                    >
                                        🎟 View Ticket
                                    </button>

                                    {/* CANCEL & REFUND */}

                                    <button
                                        className="mybooking-cancel-btn"
                                        onClick={async () => {

                                            if (window.confirm(
                                                'Are you sure you want to cancel and request a refund?'
                                            )) {

                                                try {

                                                    const res =
                                                        await cancelbooking(booking.id)

                                                    alert(res.data.msg)

                                                    setBookings(prev =>
                                                        prev.map(item =>
                                                            item.id === booking.id
                                                                ? {
                                                                    ...item,
                                                                    status: 'refund_initiated'
                                                                }
                                                                : item
                                                        )
                                                    )

                                                } catch (error) {

                                                    console.log(error)
                                                    alert('Unable to initiate refund')

                                                }
                                            }
                                        }}
                                    >
                                        Cancel & Refund
                                    </button>

                                </div>

                            )}

                            {/* CANCELLED - DELETE */}

                            {booking.status === 'cancelled' && (

                                <div className="mybooking-actions">

                                    <button
                                        className="mybooking-delete-btn"
                                        onClick={() => handleDelete(booking.id)}
                                    >
                                        Delete Booking
                                    </button>

                                </div>

                            )}

                        </div>

                    </div>

                ))

            )}

            {/* FOOTER */}

            <div className="mybooking-footer">

                <button onClick={() => navigate('/customer')}>
                    ← Back to Customer Page
                </button>

            </div>

        </div>

    )
}

export default MyBookings
