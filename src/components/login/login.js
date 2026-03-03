import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import bcrypt from 'bcryptjs';

function Login(){
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassowrd] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        const crypwd = await bcrypt.hash(password, 7);
        console.log("going to call ", {username});
        e.preventDefault();
        setError('');
        var login_url = 'http://parama.com:8082/emp/employees';
        var login_url_1 = 'https://parama.com:8001/cop/login';
        const auth_token = 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJyYWphIiwiaWF0IjoxNzY2ODY0MDk4LCJleHAiOjE3NjY4Njc2OTh9.N4dReo9Gy_7mnDzeseX-FRTGHLi6lFbsSj0epB7tIgdCRIa27hzA8lgiGOvhjPRGMiAGElS-YzpwPmotJV3aPg';
    try {
        const response = await fetch(login_url, {
            method:'POST',
            headers:{'content-type':'application/json',
                'Authorization':`Bearer ${auth_token}`,
                 'Access-Control-Allow-Origin':'*',
                'Access-Control-Allow-Methods':'POST'
            },
            body:JSON.stringify({username, password})
        });
        if(!response.ok){
            console.log('Login Fail!');
            alert('Login Fail!');
            throw new Error('Invalid credentials');
        } else {
            console.log('Login Successful!');
            alert('Login Successful!');
        }
        const data = await response.json();
        localStorage.setItem('authToken',data.token);
        alert('Login Successful!');
        if(username == 'raja' && password == 'raja'){

             navigate('/product'); 
        }
    }
    catch(err){ setError(err.message);}
    };
    
    return(
        <form>
            <h2>Login</h2>
            <input type='text' placeholder='Username' value={username}
            onChange={(e) => setUsername(e.target.value)} required/>

            <input type='password' placeholder='Password' value={password}
            onChange={(e) => setPassowrd(e.target.value)} required/>
            <button type='submit' onSubmit={handleLogin}>Login</button>
            {error && <p style={{color:'red'}}>{error}</p>}
        </form>
    );
} export default Login;