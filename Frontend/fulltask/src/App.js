import './App.css';
import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { FloatLabel } from "primereact/floatlabel";
import { Button } from 'primereact/button';
import axios from 'axios';

function App() {
  const [name, setname] = useState('');
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');

  const handleSignup = async (e) => {

    e.preventDefault();
    const userData = { name, email, password };
    try {
      const res = await axios.post('http://localhost:3001/register', userData);
      alert(res.data.message);

    }
    catch (error) {
      alert("Please fill up this all fields.");
    }
    setname("");
    setemail("");
    setpassword("");
  };

  return (

    <div className="App">
      <div className="signup">

        <h1>Sign up</h1>
        <div className="card flex justify-content-center">

          <FloatLabel>
            <InputText id="name" className="p-inputtext-sm" placeholder='Username' value={name} onChange={(e) => setname(e.target.value)} />
          </FloatLabel>
          <FloatLabel>
            <InputText id="email" type="email" className="p-inputtext-sm" placeholder='Email' value={email} onChange={(e) => setemail(e.target.value)} />
          </FloatLabel>
          <FloatLabel>
            <InputText id="password" type="password" className="p-inputtext-sm" placeholder='password' value={password} onChange={(e) => setpassword(e.target.value)} />
          </FloatLabel>

          <div className="card flex justify-content-center">
            <Button id="btn" label="Sign up" onClick={handleSignup} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;