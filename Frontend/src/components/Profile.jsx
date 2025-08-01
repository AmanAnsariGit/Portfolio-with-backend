import React, { useState, useEffect, useRef } from 'react';

const Profile = ({ user, onUpdateProfile }) => {
  console.log('Profile user prop:', user);
  const [name, setName] = useState('');
  const [picture, setPicture] = useState('');
  const [preview, setPreview] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        return;
      }
      try {
        const response = await fetch('/api/users/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setName(data.name || '');
          setPicture(data.picture || '');
          setPreview(data.picture || '');
        } else {
          console.error('Failed to fetch user profile');
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };
    fetchUserProfile();
  }, []);

  useEffect(() => {
    if (cameraActive && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then((stream) => {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        })
        .catch((err) => {
          console.error("Error accessing camera: ", err);
          setCameraActive(false);
        });
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    }
  }, [cameraActive]);

  const handleSave = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Not authenticated');
      return;
    }
    try {
      const response = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, picture: preview }),
      });
      if (response.ok) {
        const data = await response.json();
        onUpdateProfile(data);
        alert('Profile updated successfully');
      } else {
        alert('Failed to update profile');
      }
    } catch (error) {
      alert('Error updating profile: ' + error.message);
    }
    setShowOptions(false);
    setCameraActive(false);
  };

  const handleAvatarClick = () => {
    setShowOptions(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        setPicture(reader.result);
        setShowOptions(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeletePicture = () => {
    setPreview('');
    setPicture('');
    setShowOptions(false);
  };

  const handleOpenCamera = () => {
    setCameraActive(true);
    setShowOptions(false);
  };

  const handleCapture = () => {
    if (canvasRef.current && videoRef.current) {
      const context = canvasRef.current.getContext('2d');
      context.drawImage(videoRef.current, 0, 0, 150, 150);
      const dataUrl = canvasRef.current.toDataURL('image/png');
      setPreview(dataUrl);
      setPicture(dataUrl);
      setCameraActive(false);
    }
  };

  const handleCancelCamera = () => {
    setCameraActive(false);
  };

  const handleCancelOptions = () => {
    setShowOptions(false);
  };

  const firstLetter = name ? name.charAt(0).toUpperCase() : '';

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-6 text-gray-900 dark:text-gray-100">
      <div className="bg-white dark:bg-gray-800 p-8 rounded shadow-md max-w-md w-full">
        <div className="text-center mb-6 relative">
          {preview ? (
            <img
              src={preview}
              alt={name}
              className="bg-blue-950 w-32 h-32 rounded-full mx-auto mb-4 object-cover cursor-pointer"
              onClick={handleAvatarClick}
              title="Click to change profile picture"
            />
          ) : (
            <div
              onClick={handleAvatarClick}
              title="Click to add profile picture"
              className="bg-blue-600 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-6xl font-bold cursor-pointer select-none"
            >
              {firstLetter}
            </div>
          )}

          {showOptions && (
            <div className="absolute top-36 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded shadow-lg p-4 z-10 w-48">
              <button
                onClick={() => {
                  fileInputRef.current.click();
                }}
                className="block w-full text-left px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
              >
                Upload
              </button>
              <button
                onClick={handleDeletePicture}
                className="block w-full text-left px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                disabled={!preview}
              >
                Delete
              </button>
              <button
                onClick={handleOpenCamera}
                className="block w-full text-left px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
              >
                Camera
              </button>
              <button
                onClick={handleCancelOptions}
                className="block w-full text-left px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
              >
                Cancel
              </button>
            </div>
          )}

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />

          {cameraActive && (
            <div className="absolute top-36 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded shadow-lg p-4 z-20 w-64">
              <video ref={videoRef} width="250" height="250" className="mx-auto rounded" />
              <canvas ref={canvasRef} width="150" height="150" className="hidden" />
              <div className="flex justify-around mt-4">
                <button
                  onClick={handleCapture}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Capture
                </button>
                <button
                  onClick={handleCancelCamera}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        <label className="block mb-4">
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 mt-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
        </label>

        <label className="block mb-4">
          Email
          <p className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 mt-1 bg-gray-200 dark:bg-gray-600 text-gray-500 select-text">
            {typeof user.email === 'object' && user.email.email ? user.email.email : 'Email not available'}
          </p>
        </label>

        <button
          onClick={handleSave}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Save
        </button>

        <button
          onClick={() => {
            if (window.confirm('Are you sure you want to logout?')) {
              window.location.reload();
              localStorage.clear();
              window.location.href = '/';
            }
          }}
          className="w-full mt-4 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </section>
  );
};

export default Profile;
