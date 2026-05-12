import { Phone, MapPin, Truck, Users, Utensils, Sparkles, Link as LinkIcon, Package, Search, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const Catering = () => {
  return (
    <div className="w-full bg-white font-sans">
      <SEO 
        title="Premium Catering"
        description="Make your next event unforgettable with Masala House Catering. Custom Indian menus for weddings, corporate events, and parties in the Bay Area."
        url="/catering"
        image="/images/catering.webp"
      />

      {/* ZONE 2: CATERING HERO */}
      <section className="relative h-[65vh] min-h-[550px] flex items-center justify-center overflow-hidden bg-dark">
        {/* Animated Background Image */}
        <motion.div 
          initial={{ scale: 1 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 25, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("/images/catering.webp")' }}
        />
        
        {/* Premium Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/90 via-dark/60 to-dark/90"></div>
        
        <div className="relative z-10 site-container text-center pt-16 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold mb-6 max-w-5xl mx-auto leading-[1.1] tracking-tight drop-shadow-lg">
               Authentic Indian Catering <br className="hidden md:block"/> for Every Occasion
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-gray-200 text-lg md:text-xl lg:text-2xl mb-12 max-w-3xl mx-auto font-light tracking-wide drop-shadow"
          >
            Premium Tray Service
            <span className="hidden md:inline lg:px-2"> · </span>
            <br className="md:hidden" />
            <span className="mt-2 md:mt-0 inline-block">Contra Costa County & Bay Area</span>
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col items-center gap-6"
          >
            <a href="#inquiry" className="btn-primary text-lg px-10 py-4 tracking-widest uppercase hover:scale-105 transition-all shadow-xl shadow-primary/20 border border-primary/50">
              GET A QUOTE
            </a>
            
            <a href="tel:+12068225058" className="inline-flex items-center text-white/80 hover:text-white transition-colors group">
              <Phone size={18} className="mr-3 text-primary group-hover:scale-110 transition-transform" />
              <span className="font-light tracking-widest text-lg drop-shadow group-hover:text-primary transition-colors">
                (206) 822-5058
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 px-4 text-center max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px bg-primary/30 w-16 md:w-24"></div>
          <h2 className="text-primary text-lg md:text-xl font-medium italic" style={{ fontFamily: 'Georgia, serif' }}>
            Why Choose our PITTSBURG Catering Services
          </h2>
          <div className="h-px bg-primary/30 w-16 md:w-24"></div>
        </div>
        <h3 className="text-2xl md:text-4xl text-primary font-bold italic leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
          Experience the best of Indian and Nepali catering with Masala House in PITTSBURG, CA
        </h3>
      </section>

      {/* Food Tray Service 1 */}
      <section className="py-12 px-4 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2">
          <h4 className="text-primary text-xl font-medium italic mb-2" style={{ fontFamily: 'Georgia, serif' }}>Food Tray Service</h4>
          <h2 className="text-3xl md:text-5xl text-primary font-bold italic mb-6 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
            For your Customised<br/>Events
          </h2>
          <p className="text-gray-700 leading-relaxed mb-8 text-sm md:text-base font-medium">
            Perfect for DIY events in Pittsburg and the East Bay, you can order freshly prepared food trays, ready to serve at your Pittsburg location. Choose from a variety of authentic Indian and Nepali dishes, with pricing based on tray size. Delivery is available throughout Contra Costa and the surrounding areas, making it easy to enjoy flavorful cuisine at your next gathering.
          </p>
          
          <div className="mb-8 border-t border-gray-200">
            <h5 className="text-primary font-bold mb-4 mt-4">Included Services</h5>
            <details className="group border-b border-gray-200 py-3 cursor-pointer">
              <summary className="flex justify-between items-center font-medium text-gray-700 hover:text-primary transition-colors outline-none marker:content-none">
                <span className="pr-4">Are there vegetarian or vegan options available?</span>
                <ChevronDown size={18} className="group-open:rotate-180 transition-transform" />
              </summary>
              <p className="py-3 text-sm text-gray-600">Yes, we offer a wide variety of vegetarian and vegan options to suit your dietary needs.</p>
            </details>
            <details className="group border-b border-gray-200 py-3 cursor-pointer">
              <summary className="flex justify-between items-center font-medium text-gray-700 hover:text-primary transition-colors outline-none marker:content-none">
                <span className="pr-4">Does the restaurant offer a lunch buffet?</span>
                <ChevronDown size={18} className="group-open:rotate-180 transition-transform" />
              </summary>
              <p className="py-3 text-sm text-gray-600">Yes, we offer a lunch buffet during specific hours. Please contact us for more details.</p>
            </details>
          </div>

          <div className="flex flex-wrap gap-4 mt-8">
            <a href="#inquiry" className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded text-sm font-bold transition-colors">
              Reserve
            </a>
            <a href="/menu" className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded text-sm font-bold flex items-center gap-2 transition-colors">
              <Search size={16} />
              VIEW Details
            </a>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <img 
            src="/images/catering.webp" 
            alt="Food Tray Service" 
            className="w-full h-auto object-cover rounded shadow-lg"
          />
        </div>
      </section>

      {/* Food Tray Service 2 */}
      <section className="py-12 px-4 max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 bg-[#fcf8f2] p-8 rounded flex justify-center items-center h-full min-h-[300px]">
          <img 
            src="/images/promo_chefs.png" 
            alt="Chef" 
            className="w-full max-w-[300px] h-auto object-contain drop-shadow-md"
          />
        </div>
        <div className="w-full md:w-1/2">
          <h4 className="text-primary text-xl font-medium italic mb-2" style={{ fontFamily: 'Georgia, serif' }}>Food Tray</h4>
          <h2 className="text-3xl md:text-5xl text-primary font-bold italic mb-6 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
            For your Customised<br/>Events
          </h2>
          <p className="text-gray-700 leading-relaxed mb-8 text-sm md:text-base font-medium">
            Perfect for DIY events in Pittsburg and the East Bay, you can order freshly prepared food trays, ready to serve at your Pittsburg location. Choose from a variety of authentic Indian and Nepali dishes, with pricing based on tray size. Delivery is available throughout Contra Costa and the surrounding areas, making it easy to enjoy flavorful cuisine at your next gathering.
          </p>
          
          <div className="mb-8 border-t border-gray-200">
            <h5 className="text-primary font-bold mb-4 mt-4">Included Services</h5>
            <details className="group border-b border-gray-200 py-3 cursor-pointer">
              <summary className="flex justify-between items-center font-medium text-gray-700 hover:text-primary transition-colors outline-none marker:content-none">
                <span className="pr-4">No FAQs available for this event</span>
                <ChevronDown size={18} className="group-open:rotate-180 transition-transform" />
              </summary>
              <p className="py-3 text-sm text-gray-600">Please contact us for more information about included services.</p>
            </details>
          </div>

          <div className="flex flex-wrap gap-4 mt-8">
            <a href="#inquiry" className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded text-sm font-bold transition-colors">
              Reserve
            </a>
            <a href="/menu" className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded text-sm font-bold flex items-center gap-2 transition-colors">
              <Search size={16} />
              VIEW Details
            </a>
          </div>
        </div>
      </section>

      {/* Background Text and Grid Section */}
      <section className="py-20 relative overflow-hidden bg-white">
        {/* Large Background Text */}
        <div className="absolute top-[20%] left-0 w-full overflow-hidden pointer-events-none opacity-[0.03] flex justify-center whitespace-nowrap z-0">
          <span className="text-[120px] md:text-[200px] font-black tracking-tighter text-black uppercase flex items-center gap-8">
            DINE-IN <span className="text-primary" style={{ WebkitTextStroke: '2px #ff6b00', color: 'transparent' }}>SPICES</span> DINING
          </span>
        </div>

        <div className="relative z-10 px-4 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px bg-primary/30 w-16 md:w-32"></div>
              <h2 className="text-primary font-medium italic text-lg md:text-xl" style={{ fontFamily: 'Georgia, serif' }}>
                Welcome to Masala House Catering!
              </h2>
              <div className="h-px bg-primary/30 w-16 md:w-32"></div>
            </div>
            <h3 className="text-3xl md:text-5xl text-primary font-bold italic mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Why Choose Our Pittsburg Catering Services
            </h3>
            <p className="text-gray-800 font-medium">
              Experience the best of Indian and Nepali catering with Masala House in Pittsburg, CA
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-x-12 md:gap-y-16">
            {[
              {
                icon: <Utensils size={32} strokeWidth={1.5} />,
                title: "Authentic Cuisine",
                desc: "Authentic Indian & Nepali Cuisine prepared by experienced chefs from our Pittsburg kitchen."
              },
              {
                icon: <Sparkles size={32} strokeWidth={1.5} />,
                title: "Quality Ingredients",
                desc: "Freshly Made, High-Quality Ingredients for the best flavors in Contra Costa County"
              },
              {
                icon: <LinkIcon size={32} strokeWidth={1.5} />,
                title: "Flexible Options",
                desc: "Flexible Menu Options to suit your event needs in Pittsburg and surrounding areas"
              },
              {
                icon: <Users size={32} strokeWidth={1.5} />,
                title: "Professional Service",
                desc: "Full-Service Staff for a Hassle-Free Experience at your Pittsburg location"
              },
              {
                icon: <Package size={32} strokeWidth={1.5} />,
                title: "Customizable Packages",
                desc: "Customizable Packages to Fit Your Event Size & Budget in Pittsburg"
              },
              {
                icon: <Truck size={32} strokeWidth={1.5} />,
                title: "Timely Delivery",
                desc: "Punctual delivery and setup throughout Contra Costa County for your peace of mind"
              }
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="flex-shrink-0 w-24 h-24 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 bg-white shadow-sm group-hover:border-primary group-hover:text-primary transition-all duration-300 mb-6">
                  {feature.icon}
                </div>
                <h4 className="text-primary font-bold mb-3">{feature.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ZONE 5: SERVICE AREAS (CITY GRID) */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="site-container px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-dark mb-4">Where We Cater</h2>
            <p className="text-subtext max-w-2xl mx-auto mb-12 text-lg">
              Bringing authentic flavors across Contra Costa County and the greater Bay Area. 
              <span className="block mt-1 font-medium text-primary">Reliable delivery. On-time setup. Premium service.</span>
            </p>
          </motion.div>

          {/* Light Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full h-[400px] mb-16 rounded-[2rem] overflow-hidden border border-borderCustom shadow-inner relative group"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100650.56306512392!2d-122.11571439019688!3d37.97120610319451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808560eb94754593%3A0xc4f98f6d7a46abf4!2sConcord%2C%20CA!5e0!3m2!1sen!2sus!4v1713596541249!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(0.6) contrast(1.1) brightness(1.05)' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
            {/* Elegant overlay to soften the map edges */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_rgba(255,255,255,0.4)]"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 max-w-6xl mx-auto">
            {/* Concord - Special Highlight */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-primary/5 border-2 border-primary/20 p-6 rounded-2xl flex flex-col items-center justify-center group hover:bg-primary transition-all duration-300 transform hover:-translate-y-1 shadow-sm"
            >
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-3 text-white group-hover:bg-white group-hover:text-primary transition-colors">
                <MapPin size={24} />
              </div>
              <h4 className="text-lg font-bold text-dark group-hover:text-white transition-colors">Concord</h4>
              <span className="text-[10px] uppercase tracking-tighter bg-primary text-white px-2 py-0.5 rounded-full mt-2 group-hover:bg-white group-hover:text-primary font-bold">Free Delivery</span>
            </motion.div>

            {[
              'Walnut Creek', 'Pleasant Hill', 'Martinez', 'Antioch', 
              'Pittsburg', 'Brentwood', 'Danville', 'Clayton', 'Bay Area'
            ].map((city, idx) => (
              <motion.div 
                key={city}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (idx + 1) * 0.05 }}
                className="bg-altBg/50 border border-borderCustom p-6 rounded-2xl flex flex-col items-center justify-center group hover:bg-white hover:border-primary/30 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md"
              >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-3 text-subtext group-hover:text-primary transition-colors shadow-sm">
                  <MapPin size={20} />
                </div>
                <h4 className="text-md font-bold text-dark group-hover:text-primary transition-colors">{city}</h4>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16 pt-8 border-t border-borderCustom inline-block"
          >
            <p className="text-subtext italic">
              Don't see your city? We frequently travel further for larger events. 
              <br className="md:hidden" />
              <a href="tel:+12068225058" className="text-primary font-bold ml-1 hover:underline underline-offset-4">Call us to check availability (206) 822-5058</a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ZONE 6: CATERING INQUIRY FORM */}
      <section id="inquiry" className="section-padding bg-altBg">
        <div className="site-container px-4">
          <div className="max-w-4xl mx-auto">
            {/* Form Header & Contact */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-dark mb-6">Get a Catering Quote</h2>
              
              <div className="inline-flex flex-col md:flex-row items-center gap-4 md:gap-8 bg-white px-8 py-4 rounded-full border border-borderCustom shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">SS</div>
                  <span className="font-bold text-dark">Sakshi Sethi</span>
                </div>
                <div className="hidden md:block w-px h-6 bg-borderCustom"></div>
                <a href="tel:+12068225058" className="flex items-center gap-3 group">
                  <Phone size={18} className="text-primary group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-dark group-hover:text-primary transition-colors">(206) 822-5058</span>
                </a>
              </div>
            </motion.div>

            {/* Premium Form */}
            <motion.form 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 lg:p-16 rounded-[2.5rem] shadow-2xl border border-borderCustom grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
            >
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-subtext">Full Name *</label>
                <input type="text" placeholder="Your name" className="w-full bg-altBg/30 border border-borderCustom px-6 py-4 rounded-xl focus:border-primary focus:outline-none transition-colors" required />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-subtext">Email Address *</label>
                <input type="email" placeholder="email@example.com" className="w-full bg-altBg/30 border border-borderCustom px-6 py-4 rounded-xl focus:border-primary focus:outline-none transition-colors" required />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-subtext">Phone Number *</label>
                <input type="tel" placeholder="(000) 000-0000" className="w-full bg-altBg/30 border border-borderCustom px-6 py-4 rounded-xl focus:border-primary focus:outline-none transition-colors" required />
              </div>

              {/* Event Type */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-subtext">Event Type *</label>
                <select className="w-full bg-altBg/30 border border-borderCustom px-6 py-4 rounded-xl focus:border-primary focus:outline-none transition-colors appearance-none" required>
                  <option value="">Select event type</option>
                  <option>Wedding</option>
                  <option>Corporate Event</option>
                  <option>Birthday Party</option>
                  <option>Family Gathering</option>
                  <option>Religious Ceremony</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Date */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-subtext">Event Date *</label>
                <input type="date" className="w-full bg-altBg/30 border border-borderCustom px-6 py-4 rounded-xl focus:border-primary focus:outline-none transition-colors" required />
              </div>

              {/* Location */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-subtext">Location / City *</label>
                <input type="text" placeholder="e.g. Concord, Walnut Creek" className="w-full bg-altBg/30 border border-borderCustom px-6 py-4 rounded-xl focus:border-primary focus:outline-none transition-colors" required />
              </div>

              {/* Guest Count */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-subtext">Guest Count *</label>
                <input type="number" placeholder="Estimated people" className="w-full bg-altBg/30 border border-borderCustom px-6 py-4 rounded-xl focus:border-primary focus:outline-none transition-colors" required />
              </div>

              {/* Service Style */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-subtext">Service Style *</label>
                <select className="w-full bg-altBg/30 border border-borderCustom px-6 py-4 rounded-xl focus:border-primary focus:outline-none transition-colors appearance-none" required>
                  <option value="">Select style</option>
                  <option>Tray Drop-off</option>
                  <option>Buffet Setup</option>
                  <option>Full Service (with Staff)</option>
                </select>
              </div>


              {/* Dietary Needs */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-subtext">Dietary Needs</label>
                <input type="text" placeholder="e.g. Vegan, Gluten-Free, Halal" className="w-full bg-altBg/30 border border-borderCustom px-6 py-4 rounded-xl focus:border-primary focus:outline-none transition-colors" />
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-xs uppercase tracking-widest font-bold text-subtext">Additional Notes</label>
                <textarea rows="4" placeholder="Tell us more about your event..." className="w-full bg-altBg/30 border border-borderCustom px-6 py-4 rounded-xl focus:border-primary focus:outline-none transition-colors"></textarea>
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2 mt-6">
                <button 
                  type="submit" 
                  className="w-full bg-primary text-white py-5 rounded-2xl font-bold tracking-[0.2em] uppercase hover:bg-primary-dark transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-primary/20"
                >
                  SUBMIT INQUIRY
                </button>
                <p className="text-center text-subtext text-xs mt-6">
                  By submitting, you agree to our team contacting you regarding your catering request. 
                  <br />We typically respond within 24 hours.
                </p>
              </div>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catering;
