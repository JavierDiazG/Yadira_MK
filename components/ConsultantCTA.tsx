import React from 'react';
import { motion } from 'framer-motion';
import { PROMOTER_PHONE_NUMBER } from '../constants';
import { ArrowRight, DollarSign, Clock, Users, Star } from 'lucide-react';

const ConsultantCTA: React.FC = () => {
  const handleJoinClick = () => {
    const message = encodeURIComponent("¡Hola Yadira! Me inspira tu página y quiero saber más sobre cómo convertirme en Consultora de Belleza.");
    window.open(`https://wa.me/${PROMOTER_PHONE_NUMBER}?text=${message}`, '_blank');
  };

  const benefits = [
    { icon: <DollarSign size={24} />, title: "50% de Ganancia", desc: "Gana hasta un 50% en todo lo que vendas." },
    { icon: <Clock size={24} />, title: "Horario Flexible", desc: "Sé tu propia jefa. Trabaja cuando quieras." },
    { icon: <Users size={24} />, title: "Hermandad", desc: "Únete a una comunidad de mujeres resilientes." },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-brand-black">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-pink via-purple-900 to-brand-black opacity-40"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-neon rounded-full blur-[128px] opacity-30"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-pink rounded-full blur-[128px] opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-neon/20 border border-brand-neon/50 text-brand-neon text-xs font-bold uppercase tracking-widest mb-6">
               <Star size={14} fill="currentColor" /> Oportunidad
            </div>
            
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
              Convierte tu Pasión <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-pink to-brand-neon">En Poder</span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-10 font-light leading-relaxed">
              Inicia tu propio negocio de belleza hoy. Ya sea que busques un ingreso extra o un imperio a tiempo completo, 
              el equipo Yadira_MK te brinda las herramientas, capacitación y confianza para triunfar.
            </p>

            <div className="grid gap-6 mb-10">
               {benefits.map((b, i) => (
                 <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="p-3 rounded-full bg-brand-pink text-white shadow-lg">
                      {b.icon}
                    </div>
                    <div>
                       <h4 className="text-white font-bold">{b.title}</h4>
                       <p className="text-gray-400 text-sm">{b.desc}</p>
                    </div>
                 </div>
               ))}
            </div>

            <button 
              onClick={handleJoinClick}
              className="group relative px-10 py-5 bg-white text-brand-black font-black uppercase tracking-widest rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              <span className="relative z-10 flex items-center gap-3">
                Únete al Equipo <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
              </span>
              <div className="absolute inset-0 bg-brand-neon opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"></div>
            </button>
          </motion.div>

          {/* Visual Composition */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="relative z-10 rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop" 
                  alt="Equipo de mujeres" 
                  className="w-full h-[600px] object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-brand-pink/90 to-transparent mix-blend-multiply opacity-80"></div>
                
                <div className="absolute bottom-10 left-10 right-10 text-center">
                   <p className="text-white font-serif italic text-3xl drop-shadow-lg">
                     "El éxito luce hermoso en ti."
                   </p>
                </div>
             </div>
             
             {/* Decorative Elements */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-pink rounded-full blur-3xl opacity-50 animate-pulse"></div>
             <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-neon rounded-full blur-3xl opacity-50 animate-pulse delay-700"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ConsultantCTA;