import React from 'react';
import AppBar from "../components/app_bar";
import NousJoindre from "../components/nous_joindre";

function JoinUsPage() {
  return (
    <div className='h-screen'>
      <AppBar />
      <div>
      <NousJoindre></NousJoindre>
      </div>
    </div>
  );
}

export default JoinUsPage;
