import React from "react";

import about from "../../assets/images/about-img.png";

import delivery from '../../assets/icons/serv-1.png';
import freshFood from "../../assets/icons/serv-2.png";
import quality from "../../assets/icons/serv-3.png";
import support from "../../assets/icons/serv-4.png";

function AboutSection() {

  const features = [
    {
      image: delivery,
      title: "Livraison Rapide"
    },

    {
      image: freshFood,
      title: "Aliments Frais"
    },

    {
      image: quality,
      title: "Meilleure Qualité"
    },

    {
      image: support,
      title: "Assistance 24h/24"
    }
  ]

  return (

    <section
      id="about"
      className="min-h-screen bg-white px-6 py-24"
    >

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* IMAGE */}
        <div className="flex justify-center">

          <img
            src={about}
            alt="about food"
            className="w-full max-w-xl"
          />

        </div>

        {/* TEXTE */}
        <div>

          <p className="text-green-500 text-2xl mb-4 font-medium">
            Pourquoi Nous Choisir?
          </p>

          <h2 className="text-5xl font-bold text-blue-950 leading-tight mb-8">
            Qu'est-Ce Qui Rend Notre Nourriture Délicieuse!
          </h2>

          <p className="text-gray-500 leading-8 mb-8">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Eos ut explicabo numquam iusto est un ipsum assumenda tempore esse corporis?
          </p>

          <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg mb-12 transition duration-300">
            Lire Plus
          </button>

          {/* FEATURES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {features.map((feature, index) => (

              <div
                key={index}
                className="bg-[#f9f9f9] p-6 rounded-2xl shadow-sm flex items-center gap-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >

                {/* IMAGE */}
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-sm">

                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-10 h-10 object-contain"
                  />

                </div>

                {/* TEXTE */}
                <h3 className="font-bold text-lg text-blue-950 leading-snug">
                  {feature.title}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutSection;