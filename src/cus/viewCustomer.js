import React, { useState } from "react";
import { useSelector } from "react-redux";
import showVideo from "../components/add/showVideo";


export default function ViewCustomer(){

    const customers = useSelector((state) => state.customers)
    const users = useSelector((state) => state.user)
    console.log('User list'+users);
    const [customer, setCustomer] = useState([]);
    const cust_url = 'http://parama.com:8001/graphql';

       const getCustomer = async () => {
            try{
                console.log('making API call', cust_url);
                const response = await fetch(cust_url,
                    {
                        method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            'Access-Control-Allo-Origin' : '*',
                            'Access-Control-Allo-Methods' :'POST'
                        },
                        body:JSON.stringify({
                            query:
                            `{
                            customers{
                                id
                                name
                                address
                                zipcode
                            }
                            }`                        
                        })
                    }
                );
                if(response.ok){
                    const res = await response.json();
                    console.log(res);
                    setCustomer(res.data.customers);

                }
            }catch(err){
                console.log("Error in get customers", err);
            }
        };


    return( 
        
    <div>
        
        Customers List 
       {
                (!customer || customer.length === 0) ? (<p>No Customer Found</p>) :
                    (
                        <table border="1"  cellPadding="10" style={{width: '100%'}}>
                            <thead>
                                <tr><th>ID</th><th>Name</th><th>address</th><th>Zip Code</th></tr>
                            </thead>
                            <tbody>

                                {

                                    customer.map((k) => (<tr key={k.id}><td>{k.id}</td><td>{k.name}</td><td>{k.address}</td><td>{k.zipcode}</td></tr>))
                                }
                            </tbody>
                        </table>


                    )
            }
        <button type='submit' onClick={getCustomer}>Get Customers</button>
            <showVideo/>
    </div>);
};