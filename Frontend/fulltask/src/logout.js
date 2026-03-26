import React from 'react';
import "./logout.css";
import { Button } from 'primereact/button';

const Logout = () => {

    const deleteuser = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("isLoggedIn")
        console.log("user is logout!!")
    }

    return (
        <div className="logout">
            <Button onClick={() => deleteuser()}>Logout</Button>
        </div>
    )
}

export default Logout
