import React from 'react';
import AppBar from "../components/app_bar";
import Calendrier from "../components/calendrier";

function CalendarPage() {
  return (
    <div className='h-screen'>
       <AppBar />
      <div>
        <Calendrier></Calendrier>
      </div>
    </div>
  );
}

export default CalendarPage;