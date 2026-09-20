import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const AppLayout = ({ token, user, role, onLogout, children }) => {
  return (
    <div className="app-layout">
      <Navbar token={token} user={user} role={role} onLogout={onLogout} />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
