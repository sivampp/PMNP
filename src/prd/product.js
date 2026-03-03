import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as router, useFetcher } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios';

export default function Product() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [emps, setEmps] = useState([]);
    const products_Url = "http://localhost:8081/cop/products";

    useEffect(async () => {
        console.log('calling ');
        await axios.get(
            products_Url ,
            {
                headers: {
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Methods': 'GET'
                }
            }
        ).then((response) => {
            console.log(' response from products API', response);
            setProducts(response.data);
            setLoading(false);
        }).catch((err) => {
            console.log(" Error in get products", err);
            setError(err.message);
            setLoading(false);
        })

        await axios.post(
            "http://parama.com:8082/login/v1",
            {
                headers: {
                    'X-CSRF-TOKEN': 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJyYWphIiwiaWF0IjoxNzY2ODYyNTM2LCJleHAiOjE3NjY4NjYxMzZ9.ojAr5tTELlnuZ0MbRLve6rfxZOA8Va7yJTgoSWIxJ_Q3RPNBk2be3OcW2rB-ZAYv3rvYOY2-B1P7PxIhr63VYg',
                    'X-CSRFToken': 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJyYWphIiwiaWF0IjoxNzY2ODYyNTM2LCJleHAiOjE3NjY4NjYxMzZ9.ojAr5tTELlnuZ0MbRLve6rfxZOA8Va7yJTgoSWIxJ_Q3RPNBk2be3OcW2rB-ZAYv3rvYOY2-B1P7PxIhr63VYg',
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Methods': 'POST'
                },
                body: JSON.stringify({
                    id: "1",
                    username: "raja",
                    password: "raja"
                })
            }
        ).then((response) => {
            console.log(response);
            setEmps(response.data);
            setLoading(false);
        }).catch((err) => {
            console.log(" Error in get employees", err);
            setError(err.message);
            setLoading(false);
        })


    }, []);

    return (
        <>
            Product Details Section.
            {
                (!products || products.length === 0) ? (<p>No Products Found</p>) :
                    (
                        <table border="1"  cellPadding="10" style={{width: '100%'}}>
                            <thead>
                                <tr><th>ID</th><th>Name</th><th>Price</th></tr>
                            </thead>
                            <tbody>

                                {

                                    products.map((k) => (<tr key={k.id}><td>{k.id}</td><td>{k.name}</td><td>{k.price}</td></tr>))
                                }
                            </tbody>
                        </table>


                    )
            }

            Employees Data :

            {Array.isArray(emps) && emps.map((k) => (<li>{k.id + '    ' + k.firstName + '   ' + k.lastName
                + '   ' + k.salary}</li>))}
        </>);
};