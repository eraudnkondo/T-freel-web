import React from "react";
import { Link } from "react-router-dom";
import tfreelogo from "../assets/images/tfreelogo.png";
import roup from "../assets/images/roup.png";


function AppBar() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-50">
        <nav
          class="flex items-center justify-between "
          aria-label="Global"
        >
          <div className="flex lg:flex-1">
            <Link to="">
          <img className="h-20 w-auto" src={roup} alt="roup"></img>
          </Link>
            <a href="" className="-m-1.5 p-1.5">
              <span className="sr-only text-white">T-FREEL</span>
              <img className="h-8 mt-6 w-auto ml-8" src={tfreelogo} alt="tfreelogo"></img>

            </a>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              class="-m-2.5 inline-flex items-center justify-center lg:rounded-md p-2.5 bg-white text-blue-800 "
            >
              <span className="sr-only ">Open main menu</span>
              <svg
                class="size-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                aria-hidden="true"
                data-slot="icon"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>

          <form className="w-1/2 lg:me-16 lg:mx-auto ">
            <div className="flex">
              <div className="relative w-full">
                <input
                  type="search"
                  to=""
                  id="search-dropdown"
                  class="block p-2.5 w-full rounded-s-lg z-20 text-sm text-gray-800 bg-white rounded-e-lg border-s-gray-50 border-s-2 border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Rechercher son colis (avec son numéro)"
                  required
                />
                <button
                  type="submit"
                  className="absolute top-0 end-0 p-2.5 text-sm font-medium h-full text-white bg-blue-700 rounded-e-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 "
                >
                   <Link to="home2">
                  <svg xmlns="http://www.w3.org/2000/svg" width={30} height={30} viewBox="0 0 30 30"><path fill="white" d="M11 16q-.6 0-1.162-.1t-1.088-.3q-.4-.15-.55-.55t.05-.8q.2-.375.575-.488t.8.013q.325.125.675.175t.7.05q1.875 0 3.188-1.312T15.5 9.5t-1.312-3.187T11 5Q9.275 5 8.012 6.163T6.55 9.05l.55-.55q.275-.275.7-.275t.7.275t.275.7t-.275.7l-2.3 2.3q-.3.3-.7.3t-.7-.3L2.5 9.9q-.275-.275-.275-.7t.3-.725Q2.8 8.2 3.2 8.2t.7.275l.65.625q.15-2.575 2-4.337T11 3q2.725 0 4.613 1.888T17.5 9.5q0 1.05-.325 2.05T16.2 13.3l5.05 5.05q.275.275.275.7t-.275.7t-.7.275t-.7-.275L14.8 14.7q-.8.65-1.775.975T11 16"></path></svg> 
                  </Link>
                  <span className="sr-only">Search</span>
                </button>
              </div>
            </div>
          </form>

          <div className="hidden lg:flex lg:gap-x-12">
            
            <a className="text-xl font-bold text-blue-700">
              <Link to="/">Présentation</Link>
            </a>
            <a className="text-xl font-semibold text-blue-700 me-8">
            <Link to="/join-us">Nous joindre</Link>
            </a>
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <a
              href="#"
              className="text-white bg-blue-700 hover:bg-blue-900 focus:ring-4  font-medium rounded-lg text-xl px-5 py-2.5 me-15 mb-2"
            >
              <Link to="/sign-up">Se Connecter</Link>
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}

export default AppBar;