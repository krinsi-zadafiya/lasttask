import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { FloatLabel } from 'primereact/floatlabel';
import { Button } from 'primereact/button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3001/login', { email, password });

            const token = response.data.token;
            localStorage.setItem('token', token);
             localStorage.setItem('isLoggedIn', 'true');
            navigate('/home')
        } catch (error) {
            alert(error.response?.data?.message || error.message);
        }
    };


    return (
        <>
            <div className='login'>
                <h1>Login page</h1>
                <div className="card flex justify-content-center">

                    <FloatLabel>
                        <InputText id="email" className="p-inputtext-sm" placeholder='Email' value={email} onChange={(e) => setemail(e.target.value)} />
                    </FloatLabel>

                    <FloatLabel>
                        <InputText id="password" type="password" className="p-inputtext-sm" placeholder='password' value={password} onChange={(e) => setpassword(e.target.value)} />
                    </FloatLabel>

                    <div className="card flex justify-content-center">
                        <Button id="btn" label="Login" type='submit' onClick={handleLogin} />
                    </div>

                </div>
            </div>
        </>
    )
}

export default Login