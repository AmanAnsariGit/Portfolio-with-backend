import React, { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminPanel from './components/AdminPanel';
import Profile from './components/Profile';

function App() {
  const [user, setUser] = useState(null); // null means not logged in
  const [isSignup, setIsSignup] = useState(false);
  const [skills, setSkills] = useState([
    'MongoDB',
    'Express',
    'React',
    'Node.js',
    'JavaScript',
    'HTML',
    'CSS',
    'Tailwind CSS',
  ]);
  const [showProfile, setShowProfile] = useState(false);

  // Add name and picture to user state
  const [userProfile, setUserProfile] = useState({
    name: '',
    picture: '',
  });

  // Add projects state
  const [projects, setProjects] = useState([
    { name: 'Portfolio Website', url: 'https://your-portfolio-url.com' },
    { name: 'E-commerce App', url: 'https://your-ecommerce-url.com' },
    { name: 'Chat Application', url: 'https://your-chatapp-url.com' },
  ]);

  // Add navigation state for pages
  const [activePage, setActivePage] = useState(() => {
    const savedPage = localStorage.getItem('activePage');
    return savedPage ? savedPage : 'home';
  });

  // Load user and profile from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedProfile = localStorage.getItem('userProfile');

    try {
      if (storedUser !== null && storedUser !== 'undefined') {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error('Error parsing stored user:', e);
      localStorage.removeItem('user');
    }

    try {
      if (storedProfile !== null && storedProfile !== 'undefined') {
        setUserProfile(JSON.parse(storedProfile));
      }
    } catch (e) {
      console.error('Error parsing stored profile:', e);
      localStorage.removeItem('userProfile');
    }
  }, []);


  // Save user and profile to localStorage on change
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  useEffect(() => {
    if (userProfile.name || userProfile.picture) {
      localStorage.setItem('userProfile', JSON.stringify(userProfile));
    } else {
      localStorage.removeItem('userProfile');
    }
  }, [userProfile]);

  
  // Save activePage to localStorage on change
  useEffect(() => {
    localStorage.setItem('activePage', activePage);
  }, [activePage]);

  const handleLogin = (email) => {
    setUser({ email, isAdmin: email === 'admin@example.com' }); // simple admin check
    setUserProfile({
      name: email === 'admin@example.com' ? 'Admin User' : 'Regular User',
      picture: '',
    });
  };

  const handleLogout = () => {
    setUser(null);
    setShowProfile(false);
    setUserProfile({ name: '', picture: '' });
  };

  const handleSignup = (email) => {
    setUser({ email, isAdmin: false });
    setUserProfile({
      name: 'Regular User',
      picture: '',
    });
  };

  const handleAddSkill = (newSkill) => {
    setSkills((prevSkills) => [...prevSkills, newSkill]);
  };

  const handleAddProject = (newProject) => {
    setProjects((prevProjects) => [...prevProjects, newProject]);
  };

  const handleUpdateProfile = ({ name, picture }) => {
    setUserProfile({ name, picture });
  };

  if (!user) {
    return (
      <BrowserRouter>
        {isSignup ? (
          <Signup onSignup={handleSignup} onSwitchToLogin={() => setIsSignup(false)} />
        ) : (
          <Login onLogin={handleLogin} onSwitchToSignup={() => setIsSignup(true)} />
        )}
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <div
        className="min-h-screen text-gray-900 dark:text-gray-100"
        style={{
          backgroundColor: '#f3f4f6',
        }}
      >
        <header className="bg-white shadow p-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">My Portfolio</h1>
          <nav className="flex items-center space-x-8 ml-auto">
            {['home', 'about', 'skills', 'projects', 'contact'].map((page) => (
              <button
                key={page}
                onClick={() => {
                  setShowProfile(page === 'profile');
                  setActivePage(page);
                }}
                className={`relative text-sm font-medium transition
                  ${
                    activePage === page
                      ? 'text-blue-600 after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-1 after:bg-blue-600 after:rounded'
                      : 'text-gray-600 hover:text-blue-600'
                  }
                `}
              >
                {page.charAt(0).toUpperCase() + page.slice(1)}
              </button>
            ))}
            {userProfile.picture || user.picture ? (
              <img
                src={userProfile.picture || user.picture}
                alt="Profile"
                className={`w-10 h-10 rounded-full cursor-pointer ${
                  activePage === 'profile' ? 'ring-2 ring-blue-600' : ''
                }`}
                onClick={() => {
                  setShowProfile(true);
                  setActivePage('profile');
                }}
                title="Go to Profile"
              />
            ) : (
              <div
                onClick={() => {
                  setShowProfile(true);
                  setActivePage('profile');
                }}
                title="Go to Profile"
                className={`bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-white cursor-pointer select-none ${
                  activePage === 'profile' ? 'ring-2 ring-blue-600' : ''
                }`}
              >
                {userProfile.name ? userProfile.name.charAt(0).toUpperCase() : ''}
              </div>
            )}
          </nav>
        </header>

        <main className="max-w-5xl mx-auto p-6">
          {showProfile ? (
            <Profile user={{ ...user, ...userProfile }} onUpdateProfile={handleUpdateProfile} />
          ) : (
            <>
              {activePage === 'home' && <Home />}
              {activePage === 'about' && <About />}
              {activePage === 'skills' && <Skills skills={skills} onAddSkill={handleAddSkill} />}
              {activePage === 'projects' && <Projects projects={projects} onAddProject={handleAddProject} />}
              {activePage === 'contact' && <Contact />}
              {activePage === <Profile user={{ ...user, ...userProfile }} onUpdateProfile={handleUpdateProfile} />}
              {user.isAdmin && activePage === 'admin' && <AdminPanel onAddSkill={handleAddSkill} />}
            </>
          )}
        </main>

        <footer className="text-center p-4 text-gray-600 dark:text-gray-400">
          &copy; {new Date().getFullYear()} My Portfolio
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
