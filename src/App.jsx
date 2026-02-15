import React from "react"; 
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/home_page";
import JoinUsPage from "./pages/join_us";
import Footer from "./components/footer";
import SignInPage from "./pages/sign_in";
import SignUpPage from "./pages/sign_up";
import PassWordPage from "./pages/pass-word";
import CalendarPage from "./pages/calendar";
import ReinitPage from "./pages/reini";
import Home2Page from "./pages/home2";
import SellerPage from "./pages/seller";
import Seller3Page from "./pages/Seller3";
import Seller4Page from "./pages/seller4";
import Seller5Page from "./pages/seller5";
import LivreurPage from "./pages/livreur"
import Seller6Page from "./pages/seller6"
import Livreur2Page from "./pages/livreur2"
import Modal3Page from "./pages/modal3";
import Livreur3Page from "./pages/livreur3"
import ValideAccountPage from "./pages/valideCompte";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-blue-50 flex flex-col">
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home2" element={<Home2Page />} />
            <Route path="/join-us" element={<JoinUsPage />} />
            <Route path="/valide/:token" element={<ValideAccountPage />} />
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/sign-up" element={<SignUpPage />} />
            <Route path="/pass-word" element={<PassWordPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/new-password/:token" element={<ReinitPage />} />
            <Route path="/seller" element={<SellerPage />} />
            <Route path="/seller3" element={<Seller3Page />} />
            <Route path="/seller4" element={<Seller4Page />} />
            <Route path="/seller5" element={<Seller5Page />} />
            <Route path="/livreur" element={<LivreurPage />} />
            <Route path="/seller6" element={<Seller6Page />} />
            <Route path="/livreur2" element={<Livreur2Page />} />
            <Route path="/modal3" element={<Modal3Page />} />
            <Route path="/livreur3" element={<Livreur3Page />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;