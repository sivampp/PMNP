import React, {useState, useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import bcrypt from 'bcryptjs';
import axios from 'axios';
import {addUser as addUserAction} from '../../store/userSlice';
import { useDispatch } from 'react-redux';

export default function Authrize(){
    console.log("Authrize() started ========================");
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassowrd] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState();
    const [data, setData] = useState([]);
    const dispatch = useDispatch();

    const emp_url = 'http://parama.com:8082/emp/employees';
    const cop_url = 'http://parama.com:8081/cop/products';
    const token_url = 'http://parama.com:8082/login/v1';

    const tok = '';

    const handleLogin =  ( async (e) => {
        e.preventDefault();
        setError('');
        try {
        const response = await fetch(token_url, {
            method:'POST',
            headers:{
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin':'*',
                'Access-Control-Allow-Methods':'POST'
            },
            body:JSON.stringify({'username':username, 'password':password})
        });
        if(!response.ok){
            console.log('Login Fail!');
            throw new Error('Invalid credentials');
        } else {
            console.log('Login Success');
        const data1 = await response.json();
        setData(data1.data);
        // dispatch(addUserAction(data1.data));
        console.log('===============================================================');
        console.log(data1.data.status);
        console.log('===============================================================');
        setToken(data1.data.token);
        setUsername(data1.data.username);
        console.log("token",data1.data.token);
        // setLoading(false);
        // localStorage.setItem('authToken',token);
        console.log('===============================================================');
        // navigate('/product');

            const userProfile = await fetch(emp_url, {
                method : 'POST',
                headers : {
                    'Content-Type': 'application/json',
                'Access-Control-Allow-Origin':'*',
                'Access-Control-Allow-Methods':'POST',
                'Authorization':`Bearer ${data1.data.token}`,
                }
            });
            if(userProfile.ok){
                const res = userProfile.json();
                // console.log('got user details 5555555555555555555555');
                console.log(res);
                dispatch(addUserAction(res));
                console.log('going to customer page');
                navigate('/customer');
            }


        }
       
    }
    catch(err){ setError(err.message);
        console.log(err.message,"++++++++++++++++++++++++++++++++++catch()");
    }
    });
        
       
    
    return(
        <div>
            { !token &&
        <form onSubmit={handleLogin}>
        {/* <form onSubmit={getProfile}> */}
        
            <h2>Login</h2>
            <input type='text' placeholder='Username' value={username}
            onChange={(e) => setUsername(e.target.value)} required/>

            <input type='text' placeholder='Password' value={password}
            onChange={(e) => setPassowrd(e.target.value)} required/>
            <button type='submit' >Login</button>
            {error && <p style={{color:'red'}}>{error+`EEEEEEEEEEEEEEEEEEE`}</p>}
            
        </form> }
        {token &&   <p>login success</p> }
        </div>
    );
};
