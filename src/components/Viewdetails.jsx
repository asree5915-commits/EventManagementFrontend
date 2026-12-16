



import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getevent } from '../services/apicalls'

function Viewdetails() {

    const { id } = useParams()
    const navigate = useNavigate()

    const [event, setEvent] = useState({})
    const [activeTab, setActiveTab] = useState('overview')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    async function fetchevent() {

        try {

            const res = await getevent(id)
            setEvent(res.data)

        } catch (error) {

            console.log(error)
            setError('Unable to load event details')

        } finally {

            setLoading(false)

        }

    }

    useEffect(() => {
        fetchevent()
    }, [id])

    if (loading) {
        return (
            <div className="event-details-page">
                <h3>Loading event details...</h3>
            </div>
        )
    }

    if (error) {
        return (
            <div className="event-details-page">
                <h3>{error}</h3>
                <button onClick={() => navigate('/organizer')}>
                    Back to Organizer
                </button>
            </div>
        )
    }

    const total = Number(event.total || 0)
    const available = Number(event.available_seats || 0)

    const sold = Math.max(0, total - available)

    const percentage = total > 0
        ? Math.min(100, Math.round((sold / total) * 100))
        : 0

    const revenue = sold * Number(event.price || 0)

    const eventImage = event.image
        ? event.image.startsWith('http')
            ? event.image
            : `http://127.0.0.1:8000${event.image}`
        : ''

    return (

        <div className="event-details-page">

            <div className="event-main">

                {/* Topbar */}

                <div className="event-topbar">

                    <div>
                        <span>Home</span> / <b>Event Details</b>
                    </div>

                    <button
                        className="edit-btn"
                        onClick={() => navigate(`/editevent/${id}`)}
                    >
                        ✎ Edit Event
                    </button>

                </div>

                {/* Hero Banner */}

                <div
                    className="event-hero-banner"
                    style={{
                        backgroundImage: eventImage
                            ? `linear-gradient(rgba(10, 5, 30, 0.65), rgba(10, 5, 30, 0.75)), url(${eventImage})`
                            : 'linear-gradient(rgba(10, 5, 30, 0.65), rgba(10, 5, 30, 0.75))',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                >

                    <div className="hero-content">

                        <span className="featured-label">
                            ★ FEATURED EVENT
                        </span>

                        <h1>{event.name}</h1>

                        <p>{event.description}</p>

                        <div className="hero-info">

                            <div>
                                <span>📅 Date & Time</span>
                                <h5>{event.date} | {event.time}</h5>
                            </div>

                            <div>
                                <span>📍 Venue Location</span>
                                <h5>{event.venue}</h5>
                            </div>

                            <div>
                                <span>🎟 Pass Price</span>
                                <h5>₹{event.price} / person</h5>
                            </div>

                            <div>
                                <span>👑 Capacity Status</span>
                                <h5>{sold} / {total} Sold ({percentage}%)</h5>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Statistics */}

                <div className="event-stats">

                    <div className="stat-card">
                        <div className="stat-icon purple">▣</div>
                        <div>
                            <span>BOOKINGS SOLD</span>
                            <h3>{sold}</h3>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">₹</div>
                        <div>
                            <span>GROSS REVENUE</span>
                            <h3>₹{revenue.toLocaleString('en-IN')}</h3>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">♙</div>
                        <div>
                            <span>SEATS LEFT</span>
                            <h3>{available}</h3>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon blue">◉</div>
                        <div>
                            <span>PAGE VIEWS</span>
                            <h3>—</h3>
                        </div>
                    </div>

                </div>

                {/* Tabs */}

                <div className="event-tabs">

                    <button
                        className={activeTab === 'overview' ? 'active' : ''}
                        onClick={() => setActiveTab('overview')}
                    >
                        ◉ Overview
                    </button>

                    <button
                        className={activeTab === 'organizer' ? 'active' : ''}
                        onClick={() => setActiveTab('organizer')}
                    >
                        ♙ Organizer Info
                    </button>

                    <button
                        className={activeTab === 'location' ? 'active' : ''}
                        onClick={() => setActiveTab('location')}
                    >
                        ⚑ Location & Map
                    </button>

                </div>

                {/* Details and Booking Status */}

                <div className="event-details-grid">

                    <div className="event-description-card">

                        {activeTab === 'overview' && (

                            <div>

                                <h3>☰ Event Description</h3>

                                <p>{event.description}</p>

                                <hr />

                                <h3>Event Information</h3>

                                <div className="detail-row">
                                    <span>Event Name</span>
                                    <b>{event.name}</b>
                                </div>

                                <div className="detail-row">
                                    <span>Date</span>
                                    <b>{event.date}</b>
                                </div>

                                <div className="detail-row">
                                    <span>Time</span>
                                    <b>{event.time}</b>
                                </div>

                                <div className="detail-row">
                                    <span>Venue</span>
                                    <b>{event.venue}</b>
                                </div>

                            </div>

                        )}

                        {activeTab === 'organizer' && (

                    <div>

                        <h3>♙ Organizer Information</h3>

                        <div className="detail-row">
                            <span>Organizer Name</span>
                            <b>{event.organizer?.username || 'Not Available'}</b>
                        </div>

                        <div className="detail-row">
                            <span>Email</span>
                            <b>{event.organizer?.email || 'Not Available'}</b>
                        </div>

                        <div className="detail-row">
                            <span>Phone</span>
                            <b>{event.organizer?.phone || 'Not Available'}</b>
                        </div>

                        <div className="detail-row">
                            <span>Event Name</span>
                            <b>{event.name}</b>
                        </div>

                    </div>

                )}

                        {activeTab === 'location' && (

                            <div>

                                <h3>⚑ Event Location</h3>

                                <p>{event.venue}</p>

                                <p>Event Date: {event.date}</p>

                            </div>

                        )}

                    </div>

                    {/* Booking Status */}

                    <div className="booking-status-card">

                        <div className="booking-heading">
                            <h3>Booking Status</h3>
                            <span>Capacity</span>
                        </div>

                        <p className="occupancy-text">
                            Occupancy
                            <b>{sold} of {total} Seats ({percentage}%)</b>
                        </p>

                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${percentage}%` }}
                            ></div>
                        </div>

                        <hr />

                        <div className="booking-price">
                            <span>Base Ticket Price</span>
                            <b>₹{event.price}.00</b>
                        </div>

                        <div className="booking-price">
                            <span>Seats Available</span>
                            <b>{available}</b>
                        </div>

                        <div className="booking-price">
                            <span>Total Capacity</span>
                            <b>{total}</b>
                        </div>

                        <hr />

                        <button
                            className="manage-booking-btn"
                            onClick={() => navigate(`/editevent/${id}`)}
                        >
                            ✎ Edit Event
                        </button>

                        <hr />

                        <button
                            className="manage-booking-btn"
                            onClick={() => navigate(`/managebookings/${id}`)}
                        >
                            ☷ Manage Bookings
                        </button>

                    </div>

                </div>

            </div>

        </div>

    )

}

export default Viewdetails