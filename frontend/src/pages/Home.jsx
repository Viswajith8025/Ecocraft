import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Leaf, 
  Recycle, 
  Globe, 
  CheckCircle2, 
  ShieldCheck, 
  Trees, 
  Droplets,
  ArrowRight,
  Star
} from "lucide-react";
import Footer from "../components/Footer";
import heroImg from "../assets/hero-nature.png";

export default function Home() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="bg-bgColor overflow-x-hidden">
      
      {/* 🌿 HERO SECTION */}
      <section className="pt-12 pb-24 md:pt-20 md:pb-32">
        <div className="section-container">
          <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="flex-1 space-y-8"
            >
              <div className="flex items-center gap-3 text-sage font-bold tracking-[0.2em] uppercase text-xs">
                <Leaf size={16} />
                <span>Pioneering Conscious Creation</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-primary leading-[1.1] tracking-tight">
                Sustainable Living <br />
                Starts At Home.
              </h1>
              <p className="text-lg md:text-xl text-primary/70 font-light leading-relaxed max-w-xl">
                Transform everyday waste into beautiful, functional creations. 
                Our AI-driven platform guides you through a journey of creative 
                recycling and ethical craftsmanship.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                <Link to="/upload" className="btn-premium bg-primary text-white w-full sm:w-auto text-center flex items-center justify-center gap-2 group">
                  Explore Sustainable Living
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/about" className="text-primary font-medium hover:text-sage transition-colors underline underline-offset-8 decoration-earth-light/50">
                  Learn Our Mission
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95, x: 50 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl skew-y-1">
                <img 
                  src={heroImg} 
                  alt="Sustainable Minimalist Interior" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative background element */}
              <div className="absolute -inset-8 bg-earth-light/20 -z-10 rounded-[4rem] -rotate-3 blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 🌍 TRUST & AUTHENTICITY */}
      <section className="py-16 bg-white/50 border-y border-earth-light/10">
        <div className="section-container">
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-primary">
              <ShieldCheck className="text-sage" />
              <span>Certified Organic</span>
            </div>
            <div className="flex items-center gap-2 font-display text-xl font-bold text-primary">
              <Recycle className="text-sage" />
              <span>100% Sustainable</span>
            </div>
            <div className="flex items-center gap-2 font-display text-xl font-bold text-primary">
              <Star className="text-sage" />
              <span>Verified Craft</span>
            </div>
            <div className="flex items-center gap-2 font-display text-xl font-bold text-primary">
              <Globe className="text-sage" />
              <span>Global Ethical Sourcing</span>
            </div>
          </div>
        </div>
      </section>

      {/* ♻️ HOW IT WORKS */}
      <section className="py-24 md:py-32">
        <div className="section-container">
          <div className="text-center space-y-6 mb-20">
            <h4 className="text-sage font-bold tracking-widest uppercase text-xs">The Process</h4>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-primary">A Simple Cycle of Impact</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                step: "01", 
                title: "Discover Waste", 
                desc: "Identify materials in your home that often go overlooked or discarded.",
                icon: <Recycle className="text-sage" size={32} />
              },
              { 
                step: "02", 
                title: "Create Responsibly", 
                desc: "Follow AI-guided tutorials to transform waste into premium lifestyle products.",
                icon: <Leaf className="text-sage" size={32} />
              },
              { 
                step: "03", 
                title: "Inspire Others", 
                desc: "Share your journey and inspire a community toward conscious living.",
                icon: <Globe className="text-sage" size={32} />
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="group relative p-10 glass-card text-center"
              >
                <div className="absolute top-6 left-6 text-4xl font-display italic text-earth-light/20">
                  {item.step}
                </div>
                <div className="mb-6 flex justify-center">{item.icon}</div>
                <h3 className="text-xl font-display font-bold mb-4">{item.title}</h3>
                <p className="text-primary/60 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 🛍️ FEATURED PRODUCTS */}
      <section className="py-24 bg-earth-light/10 overflow-hidden">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4">
              <h4 className="text-sage font-bold tracking-widest uppercase text-xs">Curated Selection</h4>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-primary">Conscious Crafts</h2>
            </div>
            <Link to="/upload" className="text-primary font-bold flex items-center gap-2 hover:text-sage transition-colors">
              Explore All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                name: "The Terra Planter", 
                tag: "Plastic-Free", 
                price: "$24", 
                img: "https://images.unsplash.com/photo-1485955900006-10f4d324d445?auto=format&fit=crop&q=80&w=800" 
              },
              { 
                name: "Obsidian Bowl", 
                tag: "Upcycled Glass", 
                price: "$32", 
                img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800" 
              },
              { 
                name: "Woven Sage Basket", 
                tag: "100% Organic", 
                price: "$45", 
                img: "https://images.unsplash.com/photo-1591034351663-31cd378ed02d?auto=format&fit=crop&q=80&w=800" 
              }
            ].map((p, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <div className="aspect-[4/5] relative overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary">
                    {p.tag}
                  </div>
                </div>
                <div className="p-8 space-y-2">
                  <div className="flex justify-between items-center text-primary/40 text-xs font-bold uppercase tracking-widest">
                    <span>Authentic EcoCraft</span>
                    <span>{p.price}</span>
                  </div>
                  <h3 className="text-2xl font-display font-medium group-hover:text-sage transition-colors">{p.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 🌱 WHY ECOCRAFT */}
      <section className="py-24 md:py-32">
        <div className="section-container">
          <div className="flex flex-col md:flex-row gap-20 items-center">
            <div className="flex-1 space-y-12">
              <div className="space-y-4">
                <h4 className="text-sage font-bold tracking-widest uppercase text-xs">Internal Values</h4>
                <h2 className="text-3xl md:text-5xl font-display font-medium text-primary leading-tight">Authenticity Over Aesthetics.</h2>
              </div>
              
              <div className="space-y-8">
                {[
                  { title: "No Harmful Materials", desc: "Every suggested craft avoids toxic adhesives or non-biodegradable components." },
                  { title: "Ethical Sourcing", desc: "We prioritize local, minimally processed materials that respect the Earth's bounds." },
                  { title: "Low Carbon Footprint", desc: "Our tutorials focus on hand-crafted solutions that require zero fossil fuel energy." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="mt-1"><CheckCircle2 className="text-sage" size={24} /></div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-display font-bold">{item.title}</h3>
                      <p className="text-primary/60 font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 bg-primary p-12 md:p-20 rounded-[3rem] text-white space-y-8">
              <Star className="text-sage" size={48} />
              <p className="text-2xl md:text-3xl font-display italic leading-relaxed">
                "Finding a brand that truly understands the balance between design and sustainability is rare. EcoCraft doesn't just sell, it educates."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-sage">
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100" alt="Avatar" />
                </div>
                <div>
                  <p className="font-bold">Elara Vance</p>
                  <p className="text-xs text-white/50 uppercase tracking-widest">Sustainability Consultant</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 💚 IMPACT SECTION */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <Trees className="text-sage mx-auto" size={48} />
              <h3 className="text-5xl font-display font-bold">12,450+</h3>
              <p className="text-white/60 font-light uppercase tracking-widest text-xs">Trees Saved</p>
            </div>
            <div className="space-y-4">
              <Droplets className="text-sage mx-auto" size={48} />
              <h3 className="text-5xl font-display font-bold">850k</h3>
              <p className="text-white/60 font-light uppercase tracking-widest text-xs">Gallons Water Preserved</p>
            </div>
            <div className="space-y-4">
              <Recycle className="text-sage mx-auto" size={48} />
              <h3 className="text-5xl font-display font-bold">42 Tons</h3>
              <p className="text-white/60 font-light uppercase tracking-widest text-xs">Plastic Diverted</p>
            </div>
          </div>
        </div>
      </section>

      {/* 📢 FINAL CTA */}
      <section className="py-24 md:py-40 bg-bgColor relative overflow-hidden">
        <div className="section-container relative z-10 text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-7xl font-display font-bold leading-tight">
              Begin Your Sustainable <br /> Journey Today.
            </h2>
            <p className="text-lg md:text-xl text-primary/60 font-light">
              Join thousands of conscious creators transforming their homes and the planet.
            </p>
          </div>
          <div className="flex justify-center">
            <Link to="/register" className="btn-premium bg-primary text-white !px-12 !py-5 text-lg">
              Start Creating Responsibly
            </Link>
          </div>
        </div>
        
        {/* Background decorative leaf */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-5">
          <Leaf size={600} className="text-primary rotate-12" />
        </div>
      </section>

      <Footer />
    </div>
  );
}
