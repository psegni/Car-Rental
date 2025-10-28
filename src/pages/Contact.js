import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle,
  Laptop, Smartphone, Palette, Megaphone, BarChart3
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', message: '', service: 'web-dev', budget: 'not-sure', consent: false
  });
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const services = [
    { value: 'web-dev', label: 'Web Development', icon: <Laptop className="w-5 h-5" /> },
    { value: 'mobile-app', label: 'Mobile App Development', icon: <Smartphone className="w-5 h-5" /> },
    { value: 'uiux', label: 'UI/UX Design', icon: <Palette className="w-5 h-5" /> },
    { value: 'seo', label: 'SEO & Content', icon: <BarChart3 className="w-5 h-5" /> },
    { value: 'paid-media', label: 'Paid Media', icon: <Megaphone className="w-5 h-5" /> },
    { value: 'social', label: 'Social Media Marketing', icon: <Megaphone className="w-5 h-5" /> },
  ];

  const goals = [
    'Increase ROAS', 'More qualified demos', 'Rank higher on Google', 'Improve conversion rate', 'Grow social presence'
  ];

  const budgets = [
    { value: 'not-sure', label: 'Not sure yet' },
    { value: 'lt-2k', label: '< $2k / mo' },
    { value: '2-5k', label: '$2k – $5k / mo' },
    { value: '5-10k', label: '$5k – $10k / mo' },
    { value: 'gt-10k', label: '$10k+ / mo' },
  ];

  const contactInfo = [
    { icon: <Mail />, title: "Email", details: ["asdtechnologies@gmail.com"], color: "bg-blue-500" },
    { icon: <Phone />, title: "Phone", details: ["+251989677723"], color: "bg-green-500" },
    { icon: <MapPin />, title: "Office", details: ["Addis Ababa, Ethiopia"], color: "bg-purple-500" },
  ];

  const handleInputChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const toggleGoal = (goal) => {
    setSelectedGoals(prev => {
      const exists = prev.includes(goal);
      const next = exists ? prev.filter(g => g !== goal) : [...prev, goal];
      const goalsLine = next.length ? `Goals: ${next.join(', ')}\n` : '';
      setFormData(f => ({ ...f, message: `${goalsLine}${f.message.replace(/^Goals:.*\n/m, '')}` }));
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.consent) { setSubmitStatus('error'); return; }
    setIsSubmitting(true);
    setSubmitStatus(null);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name:'', email:'', phone:'', company:'', message:'', service:'web-dev', budget:'not-sure', consent:false });
      setSelectedGoals([]);
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  // Leaflet map loading
  useEffect(() => {
    let isMounted = true;
    const loadMap = async () => {
      if (window.L && mapRef.current && isMounted) {
        if (mapInstance.current) mapInstance.current.remove();
        mapInstance.current = window.L.map(mapRef.current).setView([9.0054, 38.7469], 16);
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(mapInstance.current);
        window.L.marker([9.0054, 38.7469]).addTo(mapInstance.current).bindPopup('<b>ASD Technologies & Marketing</b><br>Addis Ababa, Ethiopia').openPopup();
        setMapLoaded(true);
      }
    };
    const loadLeaflet = () => {
      if (!document.querySelector('link[href*="leaflet"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet'; link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(link);
      }
      if (!window.L) {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        script.onload = () => { if(isMounted) setTimeout(loadMap,100); };
        document.head.appendChild(script);
      } else setTimeout(loadMap,100);
    };
    loadLeaflet();
    return () => { isMounted=false; if(mapInstance.current) mapInstance.current.remove(); };
  }, []);

  return (
    <div className="min-h-screen pt-16 dark:bg-gray-900">
  
      <section className="py-20 bg-gradient-to-br from-teal-50 to-teal-100 dark:from-gray-800 dark:to-teal-900 text-center">
        <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
          Book Your Free <span className="text-teal-600 dark:text-teal-400">Growth Strategy</span>
        </motion.h1>
        <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Choose your service and goals, and we'll create a tailored tech & marketing plan within 24 hours.
        </motion.p>
      </section>

  
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((info,i)=>(
            <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} transition={{delay:i*0.1}} className={`bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 text-center`}>
              <div className={`w-16 h-16 ${info.color} rounded-lg flex items-center justify-center text-white mx-auto mb-4`}>{info.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{info.title}</h3>
              {info.details.map((d,j)=><p key={j} className="text-gray-600 dark:text-gray-300">{d}</p>)}
            </motion.div>
          ))}
        </div>
      </section>

  
      <section className="py-16 bg-gray-50 dark:bg-gray-800 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
        <motion.div initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} transition={{duration:0.8}}>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Tell Us About Your Goals</h2>
          <p className="mb-6 text-gray-600 dark:text-gray-300">Select services and goals. We'll respond with a tailored strategy.</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Full Name" className="w-full p-3 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"/>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="Email" className="w-full p-3 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"/>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone"/>
              <input type="text" name="company" value={formData.company} onChange={handleInputChange} placeholder="Company"/>
            </div>

            <div>
              <label className="block mb-2">Service of Interest</label>
              <select name="service" value={formData.service} onChange={handleInputChange} className="w-full p-3 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700">
                {services.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>


            <div>
              <label className="block mb-2">Message</label>
              <textarea name="message" value={formData.message} onChange={handleInputChange} rows="5" className="w-full p-3 rounded-lg border dark:border-gray-600 bg-white dark:bg-gray-700"/>
              <div className="mt-3 flex flex-wrap gap-2">
                {goals.map(g=>(
                  <button type="button" key={g} onClick={()=>toggleGoal(g)} className={`px-3 py-1 rounded-full text-sm border ${selectedGoals.includes(g)?'bg-teal-600 text-white':'bg-white dark:bg-gray-700'}`}>{g}</button>
                ))}
              </div>
            </div>

            <label className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
              <input type="checkbox" checked={formData.consent} onChange={e=>setFormData(f=>({...f,consent:e.target.checked}))} className="mt-1"/>
              I consent to be contacted and accept the privacy policy.
            </label>

            <motion.button type="submit" whileHover={{scale:1.05}} whileTap={{scale:0.95}} disabled={isSubmitting} className="w-full bg-teal-600 text-white p-4 rounded-lg flex items-center justify-center">
              {isSubmitting ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-3"/>:<Send className="w-5 h-5 mr-3"/>}
              <span>{isSubmitting?'Submitting...':'Send Message'}</span>
            </motion.button>

            {submitStatus==='success' && <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="mt-4 p-4 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-lg flex items-center gap-2"><CheckCircle/>Thanks! We'll reply within 24 hours.</motion.div>}
            {submitStatus==='error' && <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="mt-4 p-4 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-lg flex items-center gap-2"><AlertCircle/>Please accept the consent and complete required fields.</motion.div>}
          </form>
        </motion.div>


        <motion.div initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} transition={{duration:0.8}}>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Our Location</h2>
          <div ref={mapRef} className="h-96 w-full rounded-lg shadow-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
            {!mapLoaded && <div className="text-gray-500 dark:text-gray-400 text-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500 mx-auto mb-2"></div><p>Loading map...</p></div>}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Contact;
