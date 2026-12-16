
import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { logout, getusers } from '../services/apicalls'

function Navbar() {
    const navigate = useNavigate()
    const location = useLocation()
    const isLoggedIn = !!localStorage.getItem('Token')

    async function handleHome() {
        try {
            let usersres = await getusers()

            if (usersres.data.role === 'customer') {
                navigate('/customer')
            }
            else if (usersres.data.role === 'organizer') {
                navigate('/organizer')
            }
        }
        catch (error) {
            console.log(error)
            localStorage.removeItem('Token')
            navigate('/')
        }
    }

    async function handleLogout() {
        try {
            await logout()
        }
        catch (error) {
            console.log(error)
        }
        finally {
            localStorage.removeItem('Token')
            navigate('/')
            window.location.reload()
        }
    }

    return (
        <nav className="navbar navbar-light bg-light w-100">
            <div className="container-fluid px-4">

                <Link className="navbar-brand" to="/">
                    EVENT MANAGEMENT
                </Link>

                <ul className="navbar-nav flex-row align-items-center gap-3">

                    {isLoggedIn ? (
                        <>
                            <li className="nav-item">
                                <button
                                    className="nav-link btn"
                                    onClick={handleHome}
                                >
                                    HOME
                                </button>
                            </li>

                            <li className="nav-item">
                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={handleLogout}
                                >
                                    LOGOUT
                                </button>
                            </li>
                        </>
                    ) : (
                        <li className="nav-item">
                            {location.pathname === '/register' ? (
                                <Link className="nav-link" to="/">
                                    LOGIN
                                </Link>
                            ) : (
                                <Link className="nav-link" to="/register">
                                    REGISTER
                                </Link>
                            )}
                        </li>
                    )}

                </ul>
            </div>
        </nav>
    )
}

export default Navbar
