import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import bcrypt from 'bcryptjs';
import axios from 'axios';

export default function Authrize(){
    console.log("Authrize() started ========================");
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassowrd] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [emps, setEmps] = useState([]);
    const [data, setData] = useState([]);

    const emp_url = '';
    const cop_url = 'http://parama.com:8081/cop/products';
    const token_url = 'http://parama.com:8082/login/v1';


    // const handleLogin = async (e) => {
    //     e.preventDefault();
    //     setError('');
    //     const login_url = 'http://parama.com:8082/login/v1';
    //     var emp_url = 'http://parama.com:8082/emp/employees/';
    //     const auth_token = 
    //     'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJyYWphIiwiaWF0IjoxNzU4MjQ5ODkyLCJleHAiOjE3NTgyNTM0OTJ9.lB8DHgIbMZtTDlhQ6ViYDvfP5VkWLtxBy97zZzaM3-Y083jo_-FK0GsSn_B_HUYUSszgqTbeK1WpCVFCF6g0lg';
    //     try {
    //     const response = await fetch(login_url, {
    //         method:'POST',
    //         headers:{
    //             'Content-Type': 'application/json',
    //             'Authorization': `Bearer ${auth_token}`,
    //             'Access-Control-Allow-Origin':'*',
    //             'Access-Control-Allow-Methods':'POST'
    //         },
    //         body:JSON.stringify({'username':username, 'password':password})
    //     });
    //     if(!response.ok){
    //         console.log('Login Fail!');
    //         alert('Login Fail!');
    //         throw new Error('Invalid credentials');
    //     }
    //     const data = await response.json();
    // }
    // catch(err){ setError(err.message);}
    // };

        const handleLogin = (async (e) =>  {
            alert("authrize useEffect called");
            console.log("authrize useEffect called");

        // await axios.get({cop_url},
        //     {
        //         headers: {
        //             'Access-Control-Allow-Origin':'*',
        //             'Access-Control-Allow-Methods':'GET'
        //         }
        //     }
        // ).then((response) => {
        //     setData(response.data);
        //     setLoading(false);
        // }).catch((err) => {
        //     setError(err.message);
        //     setLoading(false);
        // })

        await axios.post(
            {token_url},
            {
                method : 'POST',
                headers: {
                    'Access-Control-Allow-Origin':'*',
                    'Access-Control-Allow-Methods':'POST'
                }
            }
        ).then((response) => {
            console.log(response);
            setEmps(response.data);
            setLoading(false);
        }).catch((err) => {
            console.log(" Error in get employees",err);
            setError(err.message);
            setLoading(false);
        })
    });

    
    return(
        <form onSubmit={handleLogin}>
            <h2>Login</h2>
            <input type='text' placeholder='Username' value={username}
            onChange={(e) => setUsername(e.target.value)} required/>

            <input type='text' placeholder='Password' value={password}
            onChange={(e) => setPassowrd(e.target.value)} required/>
            <button type='submit' >Login</button>
            {error && <p style={{color:'red'}}>{error+`EEEEEEEEEEEEEEEEEEE`}</p>}
            {emps && emps}
        </form>
    );
}; 
//export default Authrize;