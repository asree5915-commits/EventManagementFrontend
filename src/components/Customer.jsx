

import React, { useState, useEffect } from 'react'
import { getusers, getevents, sendchatbot } from '../services/apicalls'
import { useNavigate } from 'react-router-dom'

function Customer() {

    const navigate = useNavigate()

    const [events, setEvents] = useState([])
    const [username, setusername] = useState('')
    const [showChatbot, setShowChatbot] = useState(false)
    const [message, setMessage] = useState('')
    const [chatMessages, setChatMessages] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [search, setSearch] = useState('')

    async function fetchuser() {
        const res = await getusers()
        setusername(res.data.username)
    }

    async function fetchevents() {
        const res = await getevents()
        setEvents(res.data)
    }

    async function handleSend() {

        if (!message.trim() || isLoading) return

        const userMessage = message

        setChatMessages(prev => [
            ...prev,
            { sender: 'user', text: userMessage }
        ])

        setMessage('')
        setIsLoading(true)

        try {
            const res = await sendchatbot({
                message: userMessage
            })

            setChatMessages(prev => [
                ...prev,
                { sender: 'bot', text: res.data.message }
            ])
        }
        catch (error) {
            console.log(error.response?.data || error.message)

            setChatMessages(prev => [
                ...prev,
                {
                    sender: 'bot',
                    text: 'Sorry, something went wrong. Please try again.'
                }
            ])
        }
        finally {
            setIsLoading(false)
        }
    }

    function closeChatbot() {
        setShowChatbot(false)
        setChatMessages([])
        setMessage('')
    }

    useEffect(() => {
        fetchuser()
        fetchevents()
    }, [])

    const filteredEvents = events.filter(event =>
        event.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="container-fluid py-5">

            <div className="container">

                {/* Welcome Section */}

                <div className="welcome p-5 mb-5 bg-white shadow rounded text-start">

                    <div className="d-flex justify-content-between align-items-center">

                        <h2 className="text-primary">
                            Welcome, {username}
                        </h2>

                        <button
                            className="btn btn-primary"
                            onClick={() => setShowChatbot(true)}
                        >
                            <i className="bi bi-robot me-2"></i>
                            AI Assistant
                        </button>

                    </div>

                    <p className="lead">
                        Explore and book your favourite events
                    </p>

                    <button
                        className="btn btn-primary mt-3"
                        onClick={() =>
                            document.getElementById('events').scrollIntoView({
                                behavior: 'smooth'
                            })
                        }
                    >
                        View Events
                    </button>

                </div>

                {/* Search Events */}

                <div className="mb-5">

                    <h3 className="text-primary mb-3">
                        Find Events
                    </h3>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search events..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                {/* Events */}

                <div id="events">

                    <h3 className="text-primary mb-4">
                        Upcoming Events
                    </h3>

                    <div className="row">

                        {filteredEvents.length > 0 ? (

                            filteredEvents.map((event) => (

                                <div
                                    className="col-lg-4 col-md-6 mb-4"
                                    key={event.id}
                                >

                                    <div className="card h-100 shadow border-0">

                                        <img
                                            src={
                                                event.image ||
                                                'https://images.unsplash.com/photo-1540575467063-178a50c2df87'
                                            }
                                            alt={event.name}
                                            style={{
                                                height: '180px',
                                                objectFit: 'cover'
                                            }}
                                        />

                                        <div className="card-body">

                                            <h5 className="text-primary">
                                                {event.name}
                                            </h5>

                                            <p>📅 {event.date}</p>
                                            <p>🕒 {event.time}</p>
                                            <p>📍 {event.venue}</p>

                                            <button
                                                className="btn btn-primary w-100"
                                                onClick={() =>
                                                    navigate(`/booking/${event.id}`)
                                                }
                                            >
                                                Book Now
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))

                        ) : (

                            <div className="text-center">
                                <h5>No events found</h5>
                            </div>

                        )}

                    </div>

                </div>

            </div>

            {/* Chatbot Popup */}

            {showChatbot && (

                <div className="chatbot-popup shadow">

                    <div className="chatbot-header">

                        <div>
                            <h5 className="mb-0">
                                🤖 Event Assistant
                            </h5>
                            <small>Online</small>
                        </div>

                        <button
                            className="btn text-white"
                            onClick={closeChatbot}
                        >
                            <i className="bi bi-x-lg"></i>
                        </button>

                    </div>

                    <div className="chatbot-body">

                        <div className="bot-message mb-3">
                            Hi {username}! 👋
                            <br />
                            I'm your Event Assistant.
                            <br />
                            Ask me about upcoming events, ticket prices and bookings.
                        </div>

                        {chatMessages.map((chat, index) => (

                            <div
                                key={index}
                                className={
                                    chat.sender === 'user'
                                        ? 'text-end mb-3'
                                        : 'mb-3'
                                }
                            >

                                <span className={
                                    chat.sender === 'user'
                                        ? 'user-message'
                                        : 'bot-message'
                                }>
                                    {chat.text}
                                </span>

                            </div>

                        ))}

                        {isLoading && (
                            <div className="bot-message mb-3">
                                Typing...
                            </div>
                        )}

                    </div>

                    <div className="chatbot-footer">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Ask about events..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSend()
                            }}
                        />

                        <button
                            className="btn btn-primary"
                            onClick={handleSend}
                            disabled={isLoading || !message.trim()}
                        >
                            {isLoading ? (
                                <span className="spinner-border spinner-border-sm"></span>
                            ) : (
                                <i className="bi bi-send-fill"></i>
                            )}
                        </button>

                    </div>

                </div>

            )}

        </div>
    )
}

export default Customer