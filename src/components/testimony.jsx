import { Link } from "react-router-dom";
import lips from "../assets/images/lips.png";
import lips2 from "../assets/images/lips2.png";
import lips3 from "../assets/images/lips3.png";
import lips4 from "../assets/images/lips4.png";
import eva from "../assets/images/eva.png";
import backg from "../assets/images/backg.png";
import backgr from "../assets/images/backgr.png";

function Testimonials() {
  const images = [lips, lips2, lips3, lips4];
  return (
    <>
           <div className=" ml-99 mt-20 bg-blue-50 ">
             <p className="text-4xl font-semibold ">Que disent nos clients</p>
           </div>
      
        <div class="flex justify-center place-items-center">
          <div className="flex flex-col  items-center m-30">
            <Link to="">
            <img className=" hover:bg-blue-800" src={backg} />
            </Link>
          </div>

          <div class="w-full m-25">
            <div class="flex place-items-start">
              <div class="flex place-items-center w-1/3">
                <div className="mt-15 ml-26">
                  <img src={eva} className="w-[200px] h-[200px] "></img>
                </div>
                <div class="m-1 text-center ml-6  ">
                  <h6 class="text-blue-700 font-bold text-nowrap">Eva Jane</h6>
                  <i>client</i>
                </div>
              </div>

              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 mt-25 ">
                  <div>
                    <p className="text-50  text-left ml-10 ">
                        J'utilise régulièrement l'application et elle m'aide à trouver facilemment des 
                    </p>
                  </div>
                    <div>
                      <p  className="text-50  text-left ml-10 m-2 ">
                            le produit de qualité.Le processus d'achat est simple, sécurité et la livraison 
                      </p>
                      <div>
                        <p className="text-50 text-left ml-10 m-2">
                                 rapide. Une expériance fluide et de confiance! 
                        </p>
                      </div>
                    </div>
                </div>
                <div className="relative flex mt-25 h-1 ml-[-350px]">
                            <img className="absolute z-5 left-0° w-[px] h-[80px]" src={lips} />
                          <img className="absolute z-15 left-15 w-[80px] h-[80px]" src={lips2} />
                          <img className="absolute z-30 left-25 w-[80px] h-[80px]" src={lips3} />
                          <img className="absolute z-30 left-40 w-[80px] h-[80px]" src={lips4} />
                          </div>
                          <div>
                               <p className="mt-4 -ml-25   text-4xl text-blue-500 ">
                                 + de 19 milles retours de nos utilisateurs satisfaite
                                          </p>
                                          </div>
                                     </div>
                                  </div>
                                  </div>  
                   <div className="flex flex-col items-center m-30">
                   <Link to="">
                      <img class="hover:bg-blue-800 " src={backgr} />
                      </Link>
          </div>
        </div>
    </>
  );
}
export default Testimonials;
