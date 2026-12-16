
// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { reg } from '../services/apicalls'

// function Register() {

//   const navigate = useNavigate()

//   const [data, setdata] = useState({
//     username: '',
//     password: '',
//     email: '',
//     first_name: '',
//     last_name: '',
//     role: 'customer',
//     phone: ''
//   })

//   async function usercreate(event) {
//     event.preventDefault()

//     let res = await reg(data)

//     if (res.status === 201) {
//       navigate('/')
//     }
//     else {
//       alert("cant create user")
//     }
//   }

//   return (
//     <div className="min-vh-100 d-flex justify-content-center align-items-center">

//       <div className="container text-center border border-1 p-5"
//            style={{maxWidth: '450px', borderRadius: '12px'}}>

//         <h2 className="text-primary mb-4">Register</h2>

//         <form onSubmit={usercreate}>

//           <div className="mb-3">
//             <input type="text" className="form-control"
//               onChange={(event) => setdata({...data, username: event.target.value})}
//               placeholder="Username" />
//           </div>

//           <div className="mb-3">
//             <input type="password" className="form-control"
//               onChange={(event) => setdata({...data, password: event.target.value})}
//               placeholder="Password" />
//           </div>

//           <div className="mb-3">
//             <input type="email" className="form-control"
//               onChange={(event) => setdata({...data, email: event.target.value})}
//               placeholder="Email" />
//           </div>

//           <div className="mb-3">
//             <select className="form-select"
//               onChange={(event) => setdata({...data, role: event.target.value})}>

//               <option value="customer">Customer</option>
//               <option value="organizer">Organizer</option>

//             </select>
//           </div>

//           <div className="mb-3">
//             <input type="text" className="form-control"
//               onChange={(event) => setdata({...data, phone: event.target.value})}
//               placeholder="Phone" />
//           </div>

//           <div className="mb-3">
//             <input type="submit" className="btn btn-primary w-100" value="REGISTER" />
//           </div>

//         </form>

//       </div>
//     </div>
//   )
// }

// export default Register


import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { reg } from '../services/apicalls'

function Register() {

    const navigate = useNavigate()

    const [data, setdata] = useState({
        username: '',
        password: '',
        email: '',
        first_name: '',
        last_name: '',
        role: 'customer',
        phone: ''
    })

    async function usercreate(event) {

        event.preventDefault()

        try {

            let res = await reg(data)

            if (res.status === 201) {

                alert('Registration successful!')
                navigate('/')

            } else {

                alert("Can't create user")

            }

        } catch (error) {

            console.log(error.response?.data)

            alert(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                'Unable to register user'
            )

        }

    }

    return (

        <div className="min-vh-100 d-flex justify-content-center align-items-center">

            <div
                className="container text-center border border-1 p-5"
                style={{ maxWidth: '450px', borderRadius: '12px' }}
            >

                <h2 className="text-primary mb-4">Register</h2>

                <form onSubmit={usercreate}>

                    <div className="mb-3">

                        <input
                            type="text"
                            className="form-control"
                            value={data.username}
                            onChange={(event) =>
                                setdata({ ...data, username: event.target.value })
                            }
                            placeholder="Username"
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <input
                            type="password"
                            className="form-control"
                            value={data.password}
                            onChange={(event) =>
                                setdata({ ...data, password: event.target.value })
                            }
                            placeholder="Password"
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <input
                            type="email"
                            className="form-control"
                            value={data.email}
                            onChange={(event) =>
                                setdata({ ...data, email: event.target.value })
                            }
                            placeholder="Email"
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <select
                            className="form-select"
                            value={data.role}
                            onChange={(event) =>
                                setdata({ ...data, role: event.target.value })
                            }
                        >

                            <option value="customer">Customer</option>
                            <option value="organizer">Organizer</option>

                        </select>

                    </div>

                    <div className="mb-3">

                        <input
                            type="text"
                            className="form-control"
                            value={data.phone}
                            onChange={(event) =>
                                setdata({ ...data, phone: event.target.value })
                            }
                            placeholder="Phone"
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <input
                            type="submit"
                            className="btn btn-primary w-100"
                            value="REGISTER"
                        />

                    </div>

                </form>

            </div>

        </div>

    )

}

export default Register
