import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const RegisterPage = () => {
    const [item, setItem] = useState({
        name: '',
        phone: '',
        email: '',
        password: '',
        password_confirmation: ''
    });

    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) navigate('/dashboard');
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setItem({ ...item, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/api/register', item);

            if (response.data.status) {
                setSuccessMessage('Registration successful!');
                setErrorMessage('');
                setTimeout(() => navigate('/login'), 1500);
            } else {
                setErrorMessage(response.data.message);
            }
        } catch (error) {
            setErrorMessage('Registration failed. Please try again.');
        }
    };

    return (
        <div className="d-flex align-items-center py-4">
            <div className="form-signin w-100 m-auto text-center">
                <h1 className="h3 mb-3 fw-normal">Sign up for free</h1>

                <div className="card-body">
                    {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
                    {successMessage && <div className="alert alert-success">{successMessage}</div>}

                    <form onSubmit={handleSubmit}>
                        <input className="form-control mb-3" name="name" placeholder="Name" onChange={handleChange} required />
                        <input className="form-control mb-3" name="phone" placeholder="Phone" onChange={handleChange} required />
                        <input className="form-control mb-3" name="email" placeholder="Email" onChange={handleChange} required />
                        <input type="password" className="form-control mb-3" name="password" placeholder="Password" onChange={handleChange} required />
                        <input type="password" className="form-control mb-3" name="password_confirmation" placeholder="Confirm Password" onChange={handleChange} required />

                        <button className="btn btn-primary w-100">Sign Up</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
