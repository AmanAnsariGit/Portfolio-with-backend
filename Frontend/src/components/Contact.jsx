// import React from 'react';

// const Contact = () => {
//   return (
// <section className="min-h-screen flex flex-col items-center justify-center p-6 light-mode-bg light-mode-text dark-mode-bg dark-mode-text">
//   <h1 className="text-5xl font-bold mb-4 light-mode-text dark-mode-text">Contact Me</h1>
//   <p className="text-xl max-w-2xl text-center light-mode-text dark-mode-text">
//     Feel free to reach out to me via email or social media. I am open to discussing new projects, collaborations, or opportunities.
//   </p>
//   {/* You can add a contact form or contact details here */}
// </section>
//   );
// };

// export default Contact;


import React, {useState} from 'react'

const Contact = ({ onContact, onSubmit }) => {
  const [yname, setYname] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (yname && email && number) {
      try {
        const token = localStorage.getItem('token'); // Assuming token is stored in localStorage
        const response = await fetch('http://localhost:5000/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({ name: yname, email, number }),
        });
        if (response.ok) {
          alert('Contact submission successful');
          setYname('');
          setEmail('');
          setNumber('');
          if (onSubmit) {
            onSubmit({ name: yname, email, number });
          } else if (onContact) {
            onContact(email);
          }
        } else {
          const data = await response.json();
          alert(`Submission failed: ${data.message}`);
        }
      } catch (error) {
        alert('An error occurred while submitting the form');
      }
    } else {
      alert('Please fill all fields');
    }
  }

return (
  <section className="min-h-screen flex items-center justify-center bg-gray-100 p-6 dark:bg-gray-900">
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 w-full ">
      <label className="block mb-2 text-gray-900 dark:text-gray-100">
        <p>Enter your Name</p>
        <input
          type="text"
          placeholder='Enter Your Name'
          value={yname}
          onChange={(e) => setYname(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 mt-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        />
      </label>
      <label className="block mb-2 text-gray-900 dark:text-gray-100">
        <p>Enter your Email Address</p>
        <input
          type="email"
          placeholder='Enter your Email Address'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 mt-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        />
      </label>
      <label className="block mb-2 text-gray-900 dark:text-gray-100">
        <p>Enter your Mobile Number</p>
        <input
          type="number"
          placeholder='+92 --- --- ----'
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 mt-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        />
      </label>
        <p className="mt-4 text-center text-gray-900 dark:text-gray-100">
      <button
        type="submit"
        className="text-blue-600 hover:underline"
      >Submit
      </button>
</p>
    </form>
  </section>
)
}
export default Contact
