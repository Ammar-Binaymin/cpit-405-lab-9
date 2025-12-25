import React from 'react';

function About() {
  return (
    <div className="about-content">
      <h1 className="about-title">About This Lab</h1>
      <div className="about-text">
        <p>
          This is Lab 09: Working with APIs in React.js. This application demonstrates
          how to integrate external APIs into a React application.
        </p>
        <p>
          <strong>Features:</strong>
        </p>
        <ul>
          <li>Recipe search functionality using the Spoonacular API</li>
          <li>Recipe detail view with ingredients and instructions</li>
          <li>React Router for navigation</li>
          <li>State management with useState hook</li>
          <li>Data fetching with useEffect hook</li>
          <li>Event handling for user interactions</li>
        </ul>
        <p>
          This lab covers React basics, state management, event handling, routing,
          and working with external APIs using fetch with both useState and useEffect hooks.
        </p>
      </div>
    </div>
  );
}

export default About;

