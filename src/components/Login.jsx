

import React, { useState } from 'react'
import { login, getusers } from '../services/apicalls'
import { useNavigate, Link } from 'react-router-dom'

function Login() {

  const navigate = useNavigate()

  const [data, setdata] = useState({
    username: '',
    password: ''
  })

  async function loginuser(event) {
    event.preventDefault()

    let res = await login(data)

    localStorage.setItem('Token', res.data['token'])

    let usersres = await getusers()

    if (usersres.data['role'] === 'customer') {
      navigate('/customer')
    }
    else if (usersres.data['role'] === 'organizer') {
      navigate('/organizer')
    }
  }

  return (
    <div className="container-fluid py-5">
      <div className="container">

        <div className="row justify-content-center">

          <div className="col-lg-5 col-md-7">

            <div className="text-center mb-4">
              <h5 className="text-primary">WELCOME TO</h5>
              <h2>EVENT MANAGEMENT</h2>
              <p>Login to continue your journey with us</p>
            </div>

            <div className="p-5 shadow bg-white rounded">

              <h3 className="text-center mb-4">LOGIN</h3>

              <form onSubmit={loginuser}>

                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter username"
                    onChange={(event) => {
                      setdata({ ...data, username: event.target.value })
                    }}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter password"
                    onChange={(event) => {
                      setdata({ ...data, password: event.target.value })
                    }}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  LOGIN
                </button>

              </form>

              <div className="text-center mt-4">
                <p>
                  Not a member?
                  <Link to="/register" className="ms-2">
                    Create Account
                  </Link>
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Login
