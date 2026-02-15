import React from "react";
import RowItems from './row_items'
import objet1 from '../assets/images/objet1.png'
import rocket from '../assets/images/rocket.png'
import coins from '../assets/images/coins.png'
import hurricane from '../assets/images/hurricane.png'
import globe from '../assets/images/globe.png'
function WhyUs() {
    return (
        <>
        <div class=" inset-x-0 px-20 py-10 bg-blue-700 text-white flex mt-1 pt-30 ">
            <div class="text-left">
                <h4 class="text-4xl font-semibold">Pourquoi choisir T-Freel ?</h4>
                <RowItems icon={rocket} title="Rapidité & Fiabilité" text="Des délais respectés et un suivi en temps réel."></RowItems>
                <RowItems icon={coins} title="Tarifs compétitifs" text="Une livraison de qualité accessible à tous."></RowItems>
                <RowItems icon={hurricane} title="Service client réactif" text="Une équipe disponible pour répondre à toutes vos demandes."></RowItems>
                <RowItems icon={globe} title="Engagement écoresponsable" text=" Utilisation de modes de transport durables et optimisation des trajets."></RowItems>
            </div>
            <div className=" flex justify-center  w-3xl">
                <img class="  object-cover " src={objet1} alt="tfreel hero"/>
            </div>
        </div>
        </>
    ); 
};

export default WhyUs