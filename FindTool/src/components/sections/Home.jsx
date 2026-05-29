import React from 'react';

import homeimg from '../../assets/images/home-img.png';

import combo from '../../assets/images/cat-1.png';
import pizza from '../../assets/images/cat-2.png';
import burger from '../../assets/images/cat-3.png';
import chicken from '../../assets/images/cat-4.png';
import dinner from '../../assets/images/cat-5.png';
import coffee from '../../assets/images/cat-6.png';

function HeroSection() {

  const categories = [
    {
      name: "Combo",
      image: combo
    },

    {
      name: "Pizza",
      image: pizza
    },

    {
      name: "Burger",
      image: burger
    },

    {
      name: "Poulet",
      image: chicken
    },

    {
      name: "Dîner",
      image: dinner
    },

    {
      name: "Café",
      image: coffee
    }
  ]

  return (

    <section
      id="home"
      className="pt-32 pb-20 bg-[#f9f9f9]"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* HERO */}
        <div className="grid md:grid-cols-2 items-center gap-10">

          {/* TEXTE */}
          <div>

            <p className="text-green-500 text-xl mb-4 font-medium">
              Bienvenue Les Gourmets
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-[#111827] mb-6">
              Différentes Épices Pour Les Différents Goûts
            </h1>

            <p className="text-gray-500 leading-8 mb-8">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Omnis unde dolores temporibus hic quam debitis tenetur harum nemo.
            </p>

            <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition duration-300">
              Commandez Maintenant
            </button>

          </div>

          {/* IMAGE */}
          <div className="flex justify-center">

            <img
              src={homeimg}
              alt="food"
              className="w-full max-w-162.5 object-contain"
            />

          </div>

        </div>

        {/* CATEGORIES */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-5 mt-20">

          {categories.map((item, index) => (

            <div
              key={index}
              className={`rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-2
              ${index === 0
                  ? "bg-green-500 text-white"
                  : "bg-white hover:bg-green-500 hover:text-white"
                }`}
            >

              {/* IMAGE */}
              <div className="flex justify-center mb-4">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-contain"
                />

              </div>

              {/* TEXTE */}
              <h3 className="font-bold text-lg">
                {item.name}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default HeroSection