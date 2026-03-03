import React from 'react';
import {useState, useEffect} from 'react';
import './profile.css';
import nalla from '../image/nalla_2.jpeg';
import { useSelector } from 'react-redux';

export default function Profile(){
    const user = useSelector( (state) => state.user)
    const [username, setUsername] = useState('Parama.com');

    const [data, setData] = useState();
    const emp_url = 'http://parama.com:8082/emp/employees';
    const token = 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJyYWphIiwiaWF0IjoxNzU4NTg2MTQ0LCJleHAiOjE3NTg1ODk3NDR9.0EkZkpvn54KUe4DmKREWBP25okgKs0W2ZNZXFg6f97b9uwFc7mhUr-lB0caCBdqzqMe4wcJ2vjwLj3NdR1Km5g';

    // const getUserDetails = ( async () => {
        useEffect( () => { 
        console.log("User profile =========================Start");
        console.log(user);
        console.log("User profile ========================= end");
        // const res =  await fetch( emp_url, {
        //     method : 'POST',
        //     headers : {
        //         'Content-Type':'application/json',
        //         'Access-Control-Allow-Origin':'*',
        //         'Access-Control-Allow-Method':'POST',
        //         'Authorization':`Bearer ${token}`,
        //     },
        // })
        // .then(response => {
        //     if(!response.ok){
        //         console.log("User Athutication failed "); 
        //     }
        //     return response.json();
        // })
        // .then(data => { 
        //     setData(data)
        //     setUsername(data.username)
        //     console.log(data);
        //     console.log(username);
        // })
        // .catch(error => console.error("Error", error))

    }, [user]);


    return(<>
        {/* <div onClick={getUserDetails} className='user-name-prop'> {username} */}
        <div className='user-name-prop'> {user ? user.username   : username}
            <span className='user-name-prop-text'> User Name</span>
        </div>
        <img src={nalla} width='50px' height='100px' className='nalla-position' />

    </>);

    
}