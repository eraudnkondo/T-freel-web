import React from "react";
import Button from "./button";
import hero from "../assets/images/hero.png";
import rectange from "../assets/images/rectange.png";

function Hero() {
  return (
    <>
      <div class="flex mt-20 bg-blue-50 ">
      <img class="h-5" src={rectange} />
        <div class="w-5/4 text-left">
          <h3 class="text-4xl font-semibold tracking-tight text-gray-900 sm:text-6xl">
            Suivez vos <span class="text-blue-700"> colis en temps </span><br/><span class="text-blue-700"> réel </span>,
            de l'expéditeur au <br/> destinataire
          </h3>
          <p class="mt-10 p-5 -m-8 font-medium text-1xl text-gray-700">
  <span class="block mb-2 ">La solution de suivi de livraison simple et efficace pour</span>
  <span class="block mb-2 ">une expérience client optimale.</span>
  <span class="block">T-Freel Suivez vos colis en un clin d'œil</span>
</p>
          <div class="flex gap-4 m-20  ml-46 ">
            <Button    
              text="Faites une demande d'inscription"
              link="sign-in"
              isOutLine={false} 
            >
            </Button>
          </div>
        </div>

        <div class=" h-full w-full">
          <img
            class="h-full w-full  object-cover"
            src={hero}
            alt="tfreel hero"
          />
        </div>
      </div>
      
      <div class="mx-auto  max-w-2xl py-16 ms:py-14 lg:py-28 text-center">
      <div class='flex gap-x-25 mx-auto  justify-center '>
        <div>
          <img class="h-5 ml-5 " src={rectange} />
        </div>
        <h4 class="text-4xl font-semibold">C'est quoi T-Freel ?</h4>
        <div>
          <img class="h-5" src={rectange} />
        </div>
      </div>

        <p class="text-pretty font-medium text-gray-700 m-10">
          Vous êtes-vous déjà demandé où se trouve votre colis ? Avec T-Freel,
          vous n'avez plus à vous inquiéter. Notre plateforme de suivi de
          livraison en temps réel vous offre une visibilité complète sur le
          parcours de vos colis, de l'expéditeur au destinataire.
        </p>
        <img class="h-5 mx-auto -mb-15" src={rectange} />
      </div>

    </>
  );
}

export default Hero;