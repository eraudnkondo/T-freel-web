import tfree from "../assets/images/tfree.png"; 

const Footer = () => {
  return (
    <footer className="bg-blue-800 text-white p-6 text-x mt-28">
      <div className="max-w-8xl mx-auto  flex flex-col md:flex-row justify-between lg:ml-40">
      
        <div className="w-1/3 mb-6 md:mb-0 ">
          <img src={tfree} alt="tfree" className="w-24 h-auto  text-white" />
          <p className="mt-4">
            I actually don’t know what to put here, herhhh 
          </p>
           <p>like for real oo I am short of words.</p>
          <p>ahahahahahahahaha</p>
          <p>ei herhhhhh</p>
        </div>
        <div className="flex  justify-between mr-60   ">
          <div className="ml-99">
            <h3 className="font-semibold ml-60  ">Products</h3>
            <ul>
              <li><a href="#" className="hover:underline lg:ml-60 ">Ticketing</a></li>
              <li><a href="#" className="hover:underline lg:ml-60 ">E-Voting</a></li>
            </ul>
          </div>
          <div className="ml-40 ">
            <h3 className="font-semibold lg:mr-20 -ml-25  ">Company</h3>
            <ul>
              <li><a href="#" className="hover:underline -ml-25  ">Contact Us</a></li>
              <li><a href="#" className="hover:underline -ml-25  ">Pricing</a></li>
            </ul>
          </div>
        </div>
        <div className="md:w-1/3 -ml-70 ">
          <h3 className="font-semibold  ">Connect with Us</h3>
          <div className="">
          <p>Phone:   <br/> + (233) 0203502345</p>
          <div className="">
          <p>Email: <br/> votewave@gmail.com</p>
          </div>
          </div>
          <div className="flex space-x-4 mt-2 text-xl ">
            <a href="#" className="hover:text-gray-300"><svg xmlns="http://www.w3.org/2000/svg" width={30} height={30} viewBox="0 0 24 24"><g fill="none"><path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z"></path><path fill="currentColor" d="M13.5 21.888C18.311 21.164 22 17.013 22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 5.013 3.689 9.165 8.5 9.888V15H9a1.5 1.5 0 0 1 0-3h1.5v-2A3.5 3.5 0 0 1 14 6.5h.5a1.5 1.5 0 0 1 0 3H14a.5.5 0 0 0-.5.5v2H15a1.5 1.5 0 0 1 0 3h-1.5z"></path></g></svg></a>
            <a href="#" className="hover:text-gray-300"><svg xmlns="http://www.w3.org/2000/svg" width={30} height={30} viewBox="0 0 24 24"><path fill="currentColor" d="M13.028 2c1.125.003 1.696.009 2.189.023l.194.007c.224.008.445.018.712.03c1.064.05 1.79.218 2.427.465c.66.254 1.216.598 1.772 1.153a4.9 4.9 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428c.012.266.022.487.03.712l.006.194c.015.492.021 1.063.023 2.188l.001.746v1.31a79 79 0 0 1-.023 2.188l-.006.194c-.008.225-.018.446-.03.712c-.05 1.065-.22 1.79-.466 2.428a4.9 4.9 0 0 1-1.153 1.772a4.9 4.9 0 0 1-1.772 1.153c-.637.247-1.363.415-2.427.465l-.712.03l-.194.006c-.493.014-1.064.021-2.189.023l-.746.001h-1.309a78 78 0 0 1-2.189-.023l-.194-.006a63 63 0 0 1-.712-.031c-1.064-.05-1.79-.218-2.428-.465a4.9 4.9 0 0 1-1.771-1.153a4.9 4.9 0 0 1-1.154-1.772c-.247-.637-.415-1.363-.465-2.428l-.03-.712l-.005-.194A79 79 0 0 1 2 13.028v-2.056a79 79 0 0 1 .022-2.188l.007-.194c.008-.225.018-.446.03-.712c.05-1.065.218-1.79.465-2.428A4.9 4.9 0 0 1 3.68 3.678a4.9 4.9 0 0 1 1.77-1.153c.638-.247 1.363-.415 2.428-.465c.266-.012.488-.022.712-.03l.194-.006a79 79 0 0 1 2.188-.023zM12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10m0 2a3 3 0 1 1 .001 6a3 3 0 0 1 0-6m5.25-3.5a1.25 1.25 0 0 0 0 2.5a1.25 1.25 0 0 0 0-2.5"></path></svg></a>
            <a href="#" className="hover:text-gray-300"><svg xmlns="http://www.w3.org/2000/svg" width={30} height={30} viewBox="0 0 24 24"><path fill="currentColor" d="M20.47 2H3.53a1.45 1.45 0 0 0-1.47 1.43v17.14A1.45 1.45 0 0 0 3.53 22h16.94a1.45 1.45 0 0 0 1.47-1.43V3.43A1.45 1.45 0 0 0 20.47 2M8.09 18.74h-3v-9h3ZM6.59 8.48a1.56 1.56 0 1 1 0-3.12a1.57 1.57 0 1 1 0 3.12m12.32 10.26h-3v-4.83c0-1.21-.43-2-1.52-2A1.65 1.65 0 0 0 12.85 13a2 2 0 0 0-.1.73v5h-3v-9h3V11a3 3 0 0 1 2.71-1.5c2 0 3.45 1.29 3.45 4.06Z"></path></svg></a>
            <a href="#" className="hover:text-gray-300"><svg xmlns="http://www.w3.org/2000/svg" width={30} height={30} viewBox="0 0 24 24"><path fill="currentColor" d="M22.213 5.656a8.4 8.4 0 0 1-2.402.658A4.2 4.2 0 0 0 21.649 4c-.82.488-1.719.83-2.655 1.015a4.182 4.182 0 0 0-7.126 3.814a11.87 11.87 0 0 1-8.621-4.37a4.17 4.17 0 0 0-.566 2.103c0 1.45.739 2.731 1.86 3.481a4.2 4.2 0 0 1-1.894-.523v.051a4.185 4.185 0 0 0 3.355 4.102a4.2 4.2 0 0 1-1.89.072A4.185 4.185 0 0 0 8.02 16.65a8.4 8.4 0 0 1-6.192 1.732a11.83 11.83 0 0 0 6.41 1.88c7.694 0 11.9-6.373 11.9-11.9q0-.271-.012-.541a8.5 8.5 0 0 0 2.086-2.164"></path></svg></a>
          </div>
        </div>
      </div>
      <div className=" border-t border-white pt-4 pb-4 text-xs px-10">
        <a href="#" className="hover:underline ml-32">Terms & Conditions</a> | <a href="#" className="hover:underline">Privacy Policy</a>
        <p className="text-right mr-65 -mt-4 m-20">Copyright © 2024 VoteWave. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
