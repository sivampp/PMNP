import React from "react";
import App from "../App";
import '../App.css';
import { Sidemenu } from "./sidemenu";
import { Route, Routes, BrowserRouter  as Router } from 'react-router-dom';
import Customer from "../cus/customer";
import Product from "../prd/product";
import Order from "../ord/order";
import Login from "./login/login";


function Sidebar(){
    
    return(
        
        <div className="left-menu-list">
            {console.log(Sidemenu.length)}
            {/* <ul> */}
                {
                    Sidemenu.map((val, key) => {
                        return(
                        <div key={key}
                                onClick={() => {
                                    window.location.pathname=val.link
                                }} >
                                    {""}
                                    <div>{val.icon}</div>
                                    <div className='sideMenu'>{val.title}</div>
                        </div>)
                    })
                }
            {/* </ul> */}
        </div>
        );
    
    // return(<div className="Sidebar">
    //     <ul>
    //         {Sidemenu.map((val, key) => {
                
                    
    //                 <li key={key} onClick=(() => {
    //                     window.location.pathname = val.link
    //                     }) 
    //                 >
    //                     {""}
    //                     <div>{val.icon}</div>
    //                     <div>{val.title}</div>
    //                 </li>
                   
    //             );
    //         })}
    //     </ul>
    // </div>);
} export default Sidebar;
