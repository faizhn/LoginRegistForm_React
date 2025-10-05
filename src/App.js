import React, { useState } from 'react';
import EnhancedRegistrationForm from './components/EnhancedRegistrationForm';
import LoginForm from './components/LoginForm';
import './App.css';

function App() {
  const [isLoginView, setIsLoginView] = useState(true);

   const toggleView = () => {
    setIsLoginView(!isLoginView);
  };

  return (
    <div className="App">
      {isLoginView ? (
        <LoginForm onToggleView={toggleView} />
      ) : (
        <EnhancedRegistrationForm onToggleView={toggleView} />
      )}
    </div>
  );
}

export default App;