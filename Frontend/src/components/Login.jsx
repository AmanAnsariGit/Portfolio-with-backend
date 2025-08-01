import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin, onSwitchToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please enter email and password');
      return;
    }
    try {
      const response = await fetch('/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('token', data.token);
        onLogin(data);
        if (data.email === 'admin@gmail.com') {
          const adminID = data._id;
          navigate('/adminpanel');
          localStorage.setItem('adminID', JSON.stringify(adminID));
          return;
        }
        navigate('/profile');
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (error) {
      alert('Error logging in: ' + error.message);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 p-6 dark:bg-gray-900">
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-gray-100">Login</h2>
        <label className="block mb-2 text-gray-900 dark:text-gray-100">
          Email
          <input
            type="email"
            className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 mt-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label className="block mb-4 text-gray-900 dark:text-gray-100">
          Password
          <input
            type="password"
            className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 mt-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Login
        </button>
        <p className="mt-4 text-center text-gray-900 dark:text-gray-100">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToSignup}
            className="text-blue-600 hover:underline"
          >
            Signup
          </button>
        </p>
      </form>
    </section>
  );
};

export default Login;
