import React from 'react';
import './App.css';
import Event3sidebar from './assets/components/Event3sidebr';
import Event3 from './assets/components/Event3';
import Event2 from './assets/components/Event2';

function App() {
  return (
    <div className="flex font-sans bg-white">
      {/* The Sidebar Component */}
      <Event3sidebar />

      {/* Main Content Wrapper */}
      {/* ml-64 creates the space for the fixed sidebar */}
      <main className="ml-64 w-full">
        {/* <Event3/> */}
        <Event2/>
      </main>
    </div>
  );
}

export default App;