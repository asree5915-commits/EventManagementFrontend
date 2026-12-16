import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
    const navigate = useNavigate()

    useEffect(() => {
        const role = localStorage.getItem('role')

        if (role === 'customer') {
            navigate('/customer')
        } else if (role === 'organizer') {
            navigate('/organizer')
        } else {
            navigate('/')
        }
    }, [navigate])

    return null
}

export default Home