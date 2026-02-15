import React from "react";
import AppBar2 from "../components/app_bar2";
import User from "../components/user"

function Home2Page() {
  return (
    <>
        <AppBar2 />
    
      <div className="relative isolate px-6 pt-14 lg:px-8 m-10">
             <User></User>
      </div>
      </>

    
  );
}

export default Home2Page;