import React from 'react';
import { useSelector } from 'react-redux';

const AboutPage = () => {
  const count = useSelector((state) => state.counter.count);

  return (
    <div>
      <h1>About Page</h1>
      <p>This is the about page.</p>
      <p>Current Redux Count: {count}</p>
    </div>
  );
};

export default AboutPage;