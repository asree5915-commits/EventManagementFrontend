


import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getmanagebookings } from '../services/apicalls'

function Managebookings() {

    const { id } = useParams()

    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [editingBooking, setEditingBooking] = useState(null)

    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [selectedBookings, setSelectedBookings] = useState([])

    const totalBookings = bookings.length

    let totalRevenue = 0
    bookings.forEach(item => {
        if (item.status === 'completed') {
            totalRevenue += item.amount
}
    })

    let totalSeats = 0
    bookings.forEach(item => {
        totalSeats += item.seats
    })

    let pendingBookings = 0
    bookings.forEach(item => {
        if (item.status === 'pending') {
            pendingBookings++
        }
    })
    

    let filteredBookings = bookings.filter(item => {

        let statusMatch = statusFilter === 'all' || item.status === statusFilter

        let searchMatch =
            item.id.toString().includes(search) ||
            item.event.toString().includes(search) ||
            item.user.toString().includes(search) ||
            (item.order_id || '').includes(search) ||
            (item.ticket_code || '').includes(search)

        return statusMatch && searchMatch
    })

    function resetFilters() {
        setSearch('')
        setStatusFilter('all')
    }

    function handleSelect(id) {
        if (selectedBookings.includes(id)) {
            setSelectedBookings(selectedBookings.filter(item => item !== id))
        } else {
            setSelectedBookings([...selectedBookings, id])
        }
    }

    function handleSelectAll(checked) {
        if (checked) {
            setSelectedBookings(filteredBookings.map(item => item.id))
        } else {
            setSelectedBookings([])
        }
    }

    function formatDate(date) {
        return new Date(date).toLocaleDateString()
    }

    async function fetchbookings() {
        try {
            let res = await getmanagebookings(id)
            setBookings(res.data)
        } catch (error) {
            setError('Unable to load bookings')
        }
        setLoading(false)
    }

    function editbooking(item) {
        setEditingBooking({
            ...item
        })
    }

    function savebooking() {

        setBookings(bookings.map(item =>
            item.id === editingBooking.id ? editingBooking : item
        ))

        setEditingBooking(null)
        alert('Booking updated successfully!')
    }

    function deletebooking(bookingId) {

        let confirmDelete = window.confirm('Are you sure you want to delete this booking?')

        if (confirmDelete) {
            setBookings(bookings.filter(item => item.id !== bookingId))
            setSelectedBookings(selectedBookings.filter(item => item !== bookingId))
            alert('Booking deleted successfully!')
        }
    }

    useEffect(() => {
        fetchbookings()
    }, [id])

    return (
        <div className="container mt-4 mb-5 manage-bookings-page">

            <div className="manage-bookings-header">
                <p className="booking-breadcrumb">Organizer / Bookings</p>
                <h2>Manage Bookings</h2>
                <p>View and manage your event bookings</p>
            </div>

            {loading && <p className="text-center mt-4">Loading bookings...</p>}

            {error && <p className="alert alert-danger">{error}</p>}

            {!loading && !error && (
                <>
                    <div className="booking-stats">

                        <div className="booking-stat-card">
                            <span>Total Bookings</span>
                            <h3>{totalBookings}</h3>
                            <small>{totalSeats} seats booked</small>
                        </div>

                        <div className="booking-stat-card">
                            <span>Gross Revenue</span>
                            <h3>₹{totalRevenue}</h3>
                            <small>{pendingBookings} pending bookings</small>
                        </div>

                    </div>

                    <div className="booking-table-section">

                        <div className="booking-table-heading">
                            <h4>All Bookings</h4>
                            <span className="booking-count">
                                {filteredBookings.length} bookings
                            </span>
                        </div>

                        <div className="booking-filters">

                            <input
                                type="text"
                                placeholder="Search bookings..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="completed">Completed</option>
                                <option value="expired">Expired</option>
                                <option value="cancelled">Cancelled</option>
                            </select>

                            <button onClick={resetFilters}>Reset</button>

                        </div>

                        {selectedBookings.length > 0 && (
                            <p className="booking-selected-info">
                                {selectedBookings.length} booking(s) selected
                            </p>
                        )}

                        <div className="table-responsive">
                            <table className="table booking-table align-middle">

                                <thead>
                                    <tr>
                                        <th>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    filteredBookings.length > 0 &&
                                                    filteredBookings.every(item =>
                                                        selectedBookings.includes(item.id)
                                                    )
                                                }
                                                onChange={(e) => handleSelectAll(e.target.checked)}
                                            />
                                        </th>
                                        <th>Booking</th>
                                        <th>Customer</th>
                                        <th>Seats</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredBookings.length > 0 ? (
                                        filteredBookings.map(item => (
                                            <tr key={item.id}>
                                                <td>
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedBookings.includes(item.id)}
                                                        onChange={() => handleSelect(item.id)}
                                                    />
                                                </td>

                                                <td><strong>#{item.id}</strong></td>
                                                <td>{item.user}</td>
                                                <td>{item.seats}</td>
                                                <td>₹{item.amount}</td>

                                                <td>
                                                    <span className={`booking-status ${item.status}`}>
                                                        {item.status}
                                                    </span>
                                                </td>

                                                <td>{formatDate(item.created_at)}</td>

                                               <td>
                                                    <div className="d-flex gap-2">

                                                        <button
                                                            className="btn btn-sm btn-outline-primary"
                                                            onClick={() => editbooking(item)}
                                                            title="Edit"
                                                        >
                                                            <i className="bi bi-pencil-square"></i>
                                                        </button>

                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => deletebooking(item.id)}
                                                            title="Delete"
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </button>

                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="8" className="text-center py-4">
                                                No bookings found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>

                            </table>
                        </div>

                        <div className="booking-pagination">
                            Showing {filteredBookings.length} of {bookings.length} bookings
                        </div>

                    </div>
                </>
            )}

            {editingBooking && (
                <div className="booking-modal-overlay">
                    <div className="booking-modal">

                        <div className="booking-modal-header">
                            <div>
                                <h4>Edit Booking</h4>
                                <small>Booking #{editingBooking.id}</small>
                            </div>

                            <button
                                className="booking-modal-close"
                                onClick={() => setEditingBooking(null)}
                            >
                                ×
                            </button>
                        </div>

                        <div className="booking-modal-body">

                            <div className="booking-detail-row">
                                <span>Booking ID</span>
                                <strong>#{editingBooking.id}</strong>
                            </div>

                            <div className="booking-detail-row">
                                <span>Customer</span>
                                <strong>{editingBooking.user}</strong>
                            </div>

                            <div className="booking-detail-row">
                                <span>Seats</span>
                                <input
                                    type="number"
                                    min="1"
                                    value={editingBooking.seats}
                                    onChange={(e) => setEditingBooking({
                                        ...editingBooking,
                                        seats: Number(e.target.value)
                                    })}
                                />
                            </div>

                            <div className="booking-detail-row">
                                <span>Amount</span>
                                <input
                                    type="number"
                                    min="0"
                                    value={editingBooking.amount}
                                    onChange={(e) => setEditingBooking({
                                        ...editingBooking,
                                        amount: Number(e.target.value)
                                    })}
                                />
                            </div>

                            <div className="booking-detail-row">
                                <span>Status</span>
                                <select
                                    value={editingBooking.status}
                                    onChange={(e) => setEditingBooking({
                                        ...editingBooking,
                                        status: e.target.value
                                    })}
                                >
                                    <option value="pending">Pending</option>
                                    <option value="completed">Completed</option>
                                    <option value="expired">Expired</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>

                        </div>

                        <div className="booking-modal-footer">
                            <button onClick={() => setEditingBooking(null)}>
                                Cancel
                            </button>

                            <button onClick={savebooking}>
                                Save Changes
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    )
}

export default Managebookings
