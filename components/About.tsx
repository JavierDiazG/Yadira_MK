import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Target, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about-section" className="py-24 bg-brand-silver/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Composition */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                alt="Consultora Yadira" 
                className="w-full h-full object-cover"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 text-white">
                 <p className="text-xs font-bold uppercase tracking-widest text-brand-neon mb-2">Consultora de Belleza Independiente</p>
                 <h3 className="text-3xl font-serif italic">Yadira</h3>
              </div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
               <div className="flex items-center gap-2 text-brand-pink mb-2">
                 <Heart fill="currentColor" size={20} />
                 <span className="font-bold text-sm uppercase">Mi Promesa</span>
               </div>
               <p className="text-gray-600 text-sm leading-relaxed">
                 "La belleza no es solo apariencia; es la confianza que florece cuando te sientes mejor contigo misma."
               </p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-brand-black mb-6">
              Enriqueciendo la vida de las mujeres
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Bienvenida a <strong>Yadira_MK</strong>. Mi misión va más allá de vender cosméticos. Como tu Consultora de Belleza dedicada, me comprometo a brindar una experiencia personalizada que honre tu belleza única.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-pink/10 rounded-full flex items-center justify-center text-brand-pink">
                  <Target size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-black mb-2">Guía Personalizada</h4>
                  <p className="text-gray-500">
                    No más adivinanzas. Analizo tu tipo de piel y estilo de vida para crear un régimen que brinde resultados reales.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-neon/20 rounded-full flex items-center justify-center text-brand-pink">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-black mb-2">Empoderamiento a través de la Belleza</h4>
                  <p className="text-gray-500">
                    Creo en la filosofía de Mary Kay: Dios primero, familia segundo, carrera tercero. Me esfuerzo por empoderar a cada mujer que conozco.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-brand-silver">
               <p className="font-serif italic text-xl text-brand-darkSilver">
                 "Revelemos tu brillo interior, juntas."
               </p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;