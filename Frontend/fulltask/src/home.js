import React, { useEffect, useState } from "react";
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import axios from "axios";
import './home.css';

function Home() {
    const [users, setUsers] = useState([]);
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState({
        name: "",
        foodtype: "",
        price: ""
    });
    const [adddata, setadddata] = useState({
        name: "",
        foodtype: "",
        price: ""
    })

    const handleEditClick = (user) => {
        setEditData({
            name: user.name,
            foodtype: user.foodtype,
            price: user.price
        });
        setEditId(user.id);
    };

    const addfood = async () => {
        try {
            const res = await axios.post(
                `http://localhost:3001/addfood/`,
                adddata
            );
            setadddata(prevUsers => [...prevUsers, res.data]);

            alert("insert data successfully");
        } catch (err) {
            console.error(err);
        }
    }

    const updateitem = async (id) => {
        try {
            const res = await axios.put(
                `http://localhost:3001/updatefood/${id}`,
                editData
            );
            setUsers(prevUsers =>
                prevUsers.map(user =>
                    user.id === id ? { ...user, ...editData } : user
                )
            );

            alert("Updated successfully");
        } catch (err) {
            console.error(err);
        }
    };


    const deleteitem = async (id) => {
        const res = await axios.delete(`http://localhost:3001/deletefood/${id}`);
        setUsers(users.filter(user => user.id !== id));
        alert(res.data.message);

    }


    useEffect(() => {
        fetch("http://localhost:3001/food")
            .then(res => res.json())
            .then(data => {
                setUsers(data);
            })
            .catch(err => console.error(err));
    }, []);


    return (
        <div>
            <div className="header">
                <h1>Home Page </h1>
            </div>

            <div className="showdata">
                <h1>Food List</h1>

                <table border="1" cellPadding="10" >
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Categories</th>
                            <th>Price</th>
                            <th colSpan="2">Opeartion</th>

                        </tr>
                    </thead>

                    <tbody>
                        {Array.isArray(users) &&
                            users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.foodtype}</td>
                                    <td>{user.price}</td>
                                    <td>{<Button onClick={() => handleEditClick(user)}>Update</Button>}</td>
                                    <td>{<Button onClick={() => deleteitem(user.id)} >Delete</Button>}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>

            <div className="operation" >
                <form className="editform">
                    <h1>Update food</h1>

                    <div>
                        <InputText
                            id="name"
                            type="text"
                            placeholder="Name"
                            value={editData.name}
                            onChange={(e) =>
                                setEditData({ ...editData, name: e.target.value })
                            }
                        />
                    </div>
                    <div>
                        <InputText
                            id="category"
                            type="text"
                            placeholder="Category"
                            value={editData.foodtype}
                            onChange={(e) =>
                                setEditData({ ...editData, foodtype: e.target.value })
                            }
                        />
                    </div>
                    <div>
                        <InputText
                            id="price"
                            type="number"
                            placeholder="Price"
                            value={editData.price}
                            onChange={(e) =>
                                setEditData({ ...editData, price: e.target.value })
                            }
                        />
                    </div>
                    <div>
                        <Button onClick={() => updateitem(editId)}>Updated</Button>
                    </div>
                </form>

                <form className="addform">
                    <h1>Add food</h1>
                    <div>
                        <InputText
                            id="name"
                            type="text"
                            placeholder="Name"
                            value={adddata.name}
                            onChange={(e) =>
                                setadddata({ ...adddata, name: e.target.value })
                            }
                        />
                    </div>
                    <div>
                        <InputText
                            id="category"
                            type="text"
                            placeholder="Category"
                            value={adddata.foodtype}
                            onChange={(e) =>
                                setadddata({ ...adddata, foodtype: e.target.value })
                            }
                        />
                    </div>
                    <div>
                        <InputText
                            id="price"
                            type="number"
                            placeholder="Price"
                            value={adddata.price}
                            onChange={(e) =>
                                setadddata({ ...adddata, price: e.target.value })
                            }
                        />
                    </div>
                    <div>
                        <Button onClick={() => addfood()}>Add food</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Home;