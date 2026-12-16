import axios from 'axios'


export async function reg(data) {
    let res = await axios.post(
        "http://127.0.0.1:8000/users/",
        data
    )
    return res
}
export async function login(data){
    let res = await axios.post("http://127.0.0.1:8000/login", data);
    return res
}
export async function getusers() {
    let t = localStorage.getItem('Token')
    let h = {'Authorization': 'Token ' + t}

    let usersres= await axios.get("http://127.0.0.1:8000/getuser",{headers:h})
    return usersres;
}

// export async function geteventss() {
//     let res = await axios.get('http://127.0.0.1:8000/events/')
//     return res
// }

export async function getevents() {
    let t = localStorage.getItem('Token')
    let h = {'Authorization': 'Token ' + t}

    let res = await axios.get(
        'http://127.0.0.1:8000/events/',
        {headers: h}
    )
    return res
}
// export async function getevent(id) {
//     let res = await axios.get(`http://127.0.0.1:8000/events/${id}/`)
//     return res
// }
export async function getevent(id) {
    let t = localStorage.getItem('Token')
    let h = {'Authorization': 'Token ' + t}

    let res = await axios.get(
        `http://127.0.0.1:8000/events/${id}/`,
        {headers: h}
    )
    return res
}
export async function updateevent(id, data) {
    let t = localStorage.getItem('Token')
    let h = {'Authorization': 'Token ' + t}
    let res = await axios.put(`http://127.0.0.1:8000/events/${id}/`, data, {headers: h})
    return res
}
export async function getmanagebookings(id) {
    let t = localStorage.getItem('Token')
    let h = {'Authorization': 'Token ' + t}

    let res = await axios.get(
        `http://127.0.0.1:8000/managebookings/${id}/`,
        {headers: h}
    )
    return res
}

// export async function postevent(data) {
//     let t = localStorage.getItem('Token')

//     let h = {
//         'Content-Type': 'multipart/form-data',
//         'Authorization': 'Token ' + t
//     }

//     let res = await axios.post("http://127.0.0.1:8000/events/", data, { headers: h });

//     return res;
// }
export async function postevent(data) {
    let t = localStorage.getItem('Token')
    let h = {
        'Authorization': 'Token ' + t
    }

    let res = await axios.post(
        "http://127.0.0.1:8000/events/",
        data,
        { headers: h }
    )

    return res
}

export async function postbooking(data) {
    let t = localStorage.getItem('Token')

    let h = {
        'Authorization': 'Token ' + t
    }

    let res = await axios.post(
        "http://127.0.0.1:8000/booking",
        data,
        { headers: h }
    )

    return res
}

export async function verifypayment(data) {
    let t = localStorage.getItem('Token')

    let h = {
        'Authorization': 'Token ' + t
    }

    let res = await axios.post(
        "http://127.0.0.1:8000/verify",
        data,
        { headers: h }
    )

    return res
}
export async function logout() {
    let token = localStorage.getItem('Token')

    let headers = {
        'Authorization': 'Token ' + token
    }

    let res = await axios.get(
        'http://127.0.0.1:8000/logout/',
        { headers }
    )

    return res
}
export async function getmybookings() {
    let token = localStorage.getItem('Token')
    let headers = {
        'Authorization': 'Token ' + token
    }

    let res = await axios.get(
        'http://127.0.0.1:8000/booking',
        { headers }
    )
    return res
}
export async function bookingpayment(id) {
    let t = localStorage.getItem('Token')
    let h = { 'Authorization': 'Token ' + t }

    let res = await axios.get(
        `http://127.0.0.1:8000/bookingpayment/${id}/`,
        { headers: h }
    )

    return res
}


export async function cancelbooking(id) {
    let token = localStorage.getItem('Token')

    let headers = {
        'Authorization': 'Token ' + token
    }

    let res = await axios.post(
        `http://127.0.0.1:8000/cancelbooking/${id}/`,
        {},
        { headers }
    )

    return res
}

export async function deletebooking(id) {

    let token = localStorage.getItem('Token')

    let headers = {
        'Authorization': 'Token ' + token
    }

    let res = await axios.delete(
        `http://127.0.0.1:8000/deletebooking/${id}/`,
        { headers }
    )

    return res
}
export async function sendchatbot(data) {
    let t = localStorage.getItem('Token')

    let h = {
        'Authorization': 'Token ' + t,
        'Content-Type': 'application/json'
    }

    let res = await axios.post(
        "http://127.0.0.1:8000/chatbot",
        data,
        { headers: h }
    )

    return res
}