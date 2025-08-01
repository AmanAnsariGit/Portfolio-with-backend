import React from 'react';

const Home = () => {
  return (
<section className="min-h-screen flex flex-col items-center justify-center p-6 light-mode-bg light-mode-text dark-mode-bg dark-mode-text">
  <h1 className="text-5xl font-bold mb-4 light-mode-text dark-mode-text">Welcome to My Portfolio</h1>
  <p className="text-xl max-w-2xl text-center light-mode-text dark-mode-text">
    I am a MERN stack developer passionate about building scalable and efficient web applications.
  </p>
</section>
  );
};

export default Home;
