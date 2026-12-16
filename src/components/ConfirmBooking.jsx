
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { postbooking } from '../services/apicalls'

function ConfirmBooking() {

    const location = useLocation()
    const navigate = useNavigate()

    const { event, seats } = location.state || {}

    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    if (!event || !seats) {
        return (
            <div className="confirm-page">
                <h2>Booking details not found</h2>
                <button onClick={() => navigate('/events')}>
                    Back to Events
                </button>
            </div>
        )
    }

    const total = event.price * seats

    const handleConfirmBooking = async () => {
        setLoading(true)
        setMessage('')

        try {
            const response = await postbooking({
                event: event.id,
                seats: seats
            })

            navigate('/mybookings', {
                state: {
                    booking: response.data,
                    event: event,
                    seats: seats
                }
            })

        } catch (error) {
            console.log(error)
            setMessage(
                error.response?.data?.detail ||
                'Booking failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="confirm-page">

            <div className="booking-header">
                <h2>Event Booking</h2>
                <button onClick={() => navigate('/events')}>
                    Back to Events
                </button>
            </div>

            <div className="confirm-content">

                {/* <p className="confirm-step-label">
                    STEP 2 OF 2
                </p> */}

                <h2 className="confirm-welcome">
                    Confirm Your Booking
                </h2>

                <p>
                    Please review your booking details before confirming.
                </p>

                <div className="confirm-content-grid">

                    <div className="confirm-details">

                        <div className="confirm-modern-card">

                            <h3 className="confirm-card-heading">
                                Event Details
                            </h3>

                            <h2 className="confirm-event-name">
                                {event.name}
                            </h2>

                            <div className="confirm-detail-grid">

                                <div>
                                    <p>Date</p>
                                    <h4>{event.date}</h4>
                                </div>

                                <div>
                                    <p>Time</p>
                                    <h4>{event.time}</h4>
                                </div>

                                <div>
                                    <p>Venue</p>
                                    <h4>{event.venue}</h4>
                                </div>

                            </div>

                        </div>

                        <div className="confirm-modern-card">

                            <h3 className="confirm-card-heading">
                                Booking Details
                            </h3>

                            <div className="confirm-ticket-row">
                                <span>Ticket Price</span>
                                <strong>₹{event.price}</strong>
                            </div>

                            <div className="confirm-seat-row">
                                <span>Number of Seats</span>
                                <strong>{seats}</strong>
                            </div>

                        </div>

                    </div>

                    <div className="confirm-payment-card">

                        <h3 className="confirm-payment-heading">
                            Booking Summary
                        </h3>

                        <p className="confirm-payment-subtitle">
                            Your booking amount
                        </p>

                        <div className="confirm-payment-line">
                            <span>Ticket Price</span>
                            <span>₹{event.price}</span>
                        </div>

                        <div className="confirm-payment-line">
                            <span>Seats</span>
                            <span>{seats}</span>
                        </div>

                        <div className="confirm-payment-total">
                            <span>Total Amount</span>
                            <strong>₹{total}</strong>
                        </div>

                        {message && (
                            <p className="confirm-payment-error">
                                {message}
                            </p>
                        )}

                        <button
                            className="booking-confirm-btn"
                            onClick={handleConfirmBooking}
                            disabled={loading}
                        >
                            {loading ? 'Booking Your Ticket...' : 'Book Your Ticket'}
                        </button>

                        <p className="confirm-payment-subtitle">
                            Payment will be available in My Bookings.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default ConfirmBooking

