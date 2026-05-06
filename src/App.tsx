import * as React from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  Gem, 
  Heart, 
  MapPin, 
  History, 
  ShieldCheck, 
  TrendingUp, 
  ChevronRight,
  Sparkles,
  Award,
  Wallet,
  Send,
  Loader2,
  RefreshCw
} from 'lucide-react';
import { generateTailoredIdeas, GeneratedIdea } from './services/geminiService';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface BusinessIdea {
  id: number;
  name: string;
  targetAudience: string;
  whyItSells: string;
  priceRange: string;
  icon: any;
  strategy: string;
}

const STATIC_IDEAS: BusinessIdea[] = [
  {
    id: 1,
    name: "Heritage Heirlooms & Artifacts",
    targetAudience: "HNI Families, Corporate Dignitaries, NRIs",
    whyItSells: "Deep emotional connection to Indian roots. These aren't just gifts; they are investments in legacy and rare artisanal craftsmanship that increases in value.",
    priceRange: "₹50,000 - ₹5,00,000+",
    icon: History,
    strategy: "Curate authentic Pattachitra, Dokra art, or restored vintage silver from royal estates. Focus on 'provenance' and limited-edition certificates."
  },
  {
    id: 2,
    name: "Sattva Bespoke Wellness Retreats",
    targetAudience: "High-Stress Executives, Bridal Parties, Wellness Enthusiasts",
    whyItSells: "The wellness trend is booming post-pandemic. High-end, personalized Ayurvedic kits coupled with 1-on-1 virtual consultations with experts create a holistic experience.",
    priceRange: "₹15,000 - ₹1,20,000",
    icon: Heart,
    strategy: "Partner with luxury spas or boutique Ayurvedic practitioners to create custom-formulated oils and meditation tech tools in gold-accented packaging."
  },
  {
    id: 3,
    name: "Rasaveda Artisanal Gourmet Hampers",
    targetAudience: "Food Connoisseurs, Festival Season Corporate VIPs",
    whyItSells: "Mass-produced sweets are passé. Rare micro-region specialties (like Kashmiri Saffron, Monsooned Malabar Coffee) presented in handcrafted wooden chests.",
    priceRange: "₹10,000 - ₹85,000",
    icon: Gem,
    strategy: "Source directly from organic farmers and small-batch producers. Emphasize organic, farm-to-table, and zero-plastic luxury packaging."
  },
  {
    id: 4,
    name: "Aeterno Personal Legacy Journals",
    targetAudience: "Business Founders, Retiring Leaders, Family Matriarchs",
    whyItSells: "Preserving history is the ultimate luxury. A high-tech 'Living Autobiography' service including archival recording and a leather-bound, digital-screen-embedded book.",
    priceRange: "₹1,50,000 - ₹12,00,000",
    icon: ShieldCheck,
    strategy: "Employ professional biographers and videographers. Offer a 'safe-vault' physical and digital preservation guarantee."
  },
  {
    id: 5,
    name: "Prana High-Access Experience Vouchers",
    targetAudience: "Gen-Z HNIs, Experience Seekers, Reward-Based Incentives",
    whyItSells: "Millennials/Gen-Z value experiences over ownership. Private gallery views, helicopter temple tours, or dining with Michelin-starred chefs in heritage forts.",
    priceRange: "₹25,000 - ₹3,50,000",
    icon: MapPin,
    strategy: "Focus on 'un-googleable' experiences. Use a concierge-style delivery where the gift is hand-delivered by a dedicated butler."
  }
];

export default function App() {
  const [activeIdea, setActiveIdea] = useState<number>(1);
  const [showAudit, setShowAudit] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'static' | 'consultation'>('static');
  
  // Consultation State
  const [budget, setBudget] = useState('');
  const [occasion, setOccasion] = useState('');
  const [targetPerson, setTargetPerson] = useState('');
  const [loading, setLoading] = useState(false);
  const [tailoredIdeas, setTailoredIdeas] = useState<GeneratedIdea[]>([]);

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const ideas = await generateTailoredIdeas(budget, occasion, targetPerson);
      setTailoredIdeas(ideas);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getRank = (id: number) => {
    const ranks: Record<number, number> = { 4: 1, 1: 2, 5: 3, 3: 4, 2: 5 };
    return ranks[id];
  };

  const getCritique = (id: number) => {
    const critiques: Record<number, { flaw: string; fix: string }> = {
      1: { flaw: "Heavy capital lock-up and high risk of forgery/provenance disputes.", fix: "Use blockchain-based digital certificates of authenticity and move to commission-only sourcing." },
      2: { flaw: "Operational nightmare with high churn; hard to scale without massive staff.", fix: "Pivot to 'Executive Longevity'—focus on high-tech diagnostic kits over manual massages." },
      3: { flaw: "Extreme competition from hotels; low brand loyalty 'hamper fatigue'.", fix: "Subscription-only 'Private Reserve' model. Only 50 memberships available per city." },
      4: { flaw: "Hardest to sell. People are superstitious about documenting their 'end'.", fix: "Frame it as 'The Founder's Playbook' for future CEOs of the family business." },
      5: { flaw: "Third-party dependency. You are effectively just a middleman with high liability.", fix: "Own the exclusivity. Sign multi-year 'locked window' contracts with vendors." }
    };
    return critiques[id] || critiques[1];
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] selection:bg-gold/30 font-sans">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setViewMode('static'); setShowAudit(false); }}>
            <div className="w-10 h-10 bg-emerald-deep rounded-lg flex items-center justify-center text-gold">
              <Briefcase size={24} />
            </div>
            <div>
              <h1 className="font-serif font-bold text-xl tracking-tight leading-none text-charcoal">EliteGift</h1>
              <p className="text-[10px] uppercase tracking-widest text-emerald-deep/60 font-semibold">Strategic Consultant</p>
            </div>
          </div>
          <div className="flex bg-[#F9F7F2] p-1 rounded-lg border border-gold/10">
              <button 
                onClick={() => { setViewMode('static'); setShowAudit(false); }}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'static' && !showAudit ? 'bg-white shadow-sm text-emerald-deep' : 'text-charcoal/40'}`}
              >
                THE PITCH
              </button>
              <button 
                onClick={() => { setViewMode('static'); setShowAudit(true); }}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'static' && showAudit ? 'bg-charcoal shadow-sm text-white' : 'text-charcoal/40'}`}
              >
                THE AUDIT
              </button>
              <button 
                onClick={() => setViewMode('consultation')}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'consultation' ? 'bg-emerald-deep shadow-sm text-white' : 'text-charcoal/40'}`}
              >
                CONSULTATION
              </button>
          </div>
        </div>
      </nav>

      {viewMode === 'static' ? (
        <>
          {/* Hero Section */}
          <section className="pt-20 pb-12 px-6">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-deep/5 border border-emerald-deep/10 text-emerald-deep text-xs font-semibold mb-6">
                  <TrendingUp size={14} />
                  <span>Premium Market Insight 2024-2025</span>
                </div>
                <h2 className="font-serif text-5xl lg:text-7xl font-bold leading-[1.1] text-charcoal mb-8">
                  Redefine <span className="italic text-emerald-deep">Value</span> for the HNI Segment.
                </h2>
                <p className="text-lg text-charcoal/70 max-w-xl mb-10 leading-relaxed font-light">
                  Indian luxury gifting is shifting from generic excess to <span className="font-medium text-charcoal">bespoke curation</span> and <span className="font-medium text-charcoal">cultural resonance</span>. 
                  Here are 5 high-margin, scalable business strategies for the discerning elite.
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setViewMode('consultation')}
                    className="bg-emerald-deep text-white px-8 py-4 rounded-xl font-semibold shadow-xl shadow-emerald-deep/20 hover:bg-emerald-900 transition-all flex items-center gap-2"
                  >
                    Start Tailored Consultation <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative hidden lg:block"
              >
                <div className="aspect-[4/5] bg-emerald-deep rounded-3xl overflow-hidden relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2040&auto=format&fit=crop" 
                    alt="Luxury Gift Package"
                    className="w-full h-full object-cover mix-blend-overlay opacity-60 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 p-12 flex flex-col justify-end">
                    <blockquote className="text-white">
                      <p className="font-serif text-3xl italic leading-tight mb-4">"Luxury is not about price; it's about the depth of the story you give."</p>
                      <footer className="text-gold font-semibold uppercase tracking-widest text-xs">— The EliteGift Mantra</footer>
                    </blockquote>
                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl border border-gold/10">
                  <p className="text-2xl font-bold text-emerald-deep">40%+</p>
                  <p className="text-xs text-charcoal/50 font-medium">Potential Gross Margin</p>
                </div>
                <div className="absolute top-10 -right-6 bg-white p-6 rounded-2xl shadow-2xl border border-gold/10">
                  <p className="text-2xl font-bold text-emerald-deep">₹12.5k Cr</p>
                  <p className="text-xs text-charcoal/50 font-medium">India Luxury Market Size</p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Strategic Ideas Grid */}
          <section className="py-20 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                  <h3 className="font-serif text-4xl font-bold text-charcoal mb-4">Strategic Concepts</h3>
                  <p className="text-charcoal/50 max-w-md">Selecting the right niche is critical. Each concept below balances exclusivity with high operational leverage.</p>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 flex flex-col gap-3">
                  {STATIC_IDEAS.map(idea => (
                    <button
                      key={idea.id}
                      onClick={() => setActiveIdea(idea.id)}
                      className={`group relative flex items-center gap-4 p-6 rounded-2xl text-left transition-all duration-300 border ${
                        activeIdea === idea.id 
                        ? 'bg-emerald-deep border-emerald-deep shadow-xl shadow-emerald-deep/20 text-white' 
                        : 'bg-white border-charcoal/5 hover:border-gold hover:bg-[#F9F7F2] text-charcoal'
                      }`}
                    >
                      <idea.icon size={28} className={activeIdea === idea.id ? 'text-gold' : 'text-emerald-deep'} />
                      <div className="flex-1">
                        <h4 className="font-bold tracking-tight">{idea.name}</h4>
                        <p className={`text-xs ${activeIdea === idea.id ? 'text-white/60' : 'text-charcoal/40'}`}>{idea.priceRange}</p>
                      </div>
                      <ChevronRight size={18} className={`transition-transform ${activeIdea === idea.id ? 'translate-x-1' : 'opacity-0'}`} />
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIdea + (showAudit ? '-audit' : '-pitch')}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4 }}
                      className="bg-[#F9F7F2] rounded-3xl p-8 lg:p-12 border border-gold/10"
                    >
                      <div className="flex flex-wrap items-center gap-4 mb-8">
                        {!showAudit ? (
                          <>
                            <span className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-full text-xs font-bold text-emerald-deep border border-gold/10 shadow-sm">
                              <Sparkles size={14} /> Unique Value Prop
                            </span>
                            <span className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-full text-xs font-bold text-emerald-deep border border-gold/10 shadow-sm">
                              <Award size={14} /> High Margin
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="flex items-center gap-1.5 px-3 py-1 bg-charcoal rounded-full text-xs font-bold text-white shadow-sm">
                              <ShieldCheck size={14} /> Critical Rank: #{getRank(activeIdea)}
                            </span>
                            <span className="flex items-center gap-1.5 px-3 py-1 bg-red-500 rounded-full text-xs font-bold text-white shadow-sm">
                              <TrendingUp size={14} /> Risk Level: {activeIdea === 4 ? 'Low' : activeIdea === 2 ? 'Terminal' : 'High'}
                            </span>
                          </>
                        )}
                      </div>

                      <h2 className="font-serif text-4xl font-bold text-charcoal mb-6">
                        {showAudit ? "Audit: " : ""}{STATIC_IDEAS.find(i => i.id === activeIdea)?.name}
                      </h2>

                      <div className="grid md:grid-cols-2 gap-10">
                        {!showAudit ? (
                          <div className="space-y-8">
                            <div>
                              <h5 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-deep mb-3">
                                <Briefcase size={14} /> Target Audience
                              </h5>
                              <p className="text-charcoal/80 font-medium">{STATIC_IDEAS.find(i => i.id === activeIdea)?.targetAudience}</p>
                            </div>
                            
                            <div>
                              <h5 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-deep mb-3">
                                <TrendingUp size={14} /> Business Case
                              </h5>
                              <p className="text-charcoal/70 leading-relaxed italic border-l-2 border-gold pl-4">
                                {STATIC_IDEAS.find(i => i.id === activeIdea)?.whyItSells}
                              </p>
                            </div>

                            <div className="bg-white p-6 rounded-2xl border border-gold/10">
                              <h5 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-deep mb-3">
                                <Wallet size={14} /> Price Range
                              </h5>
                              <p className="text-3xl font-serif font-bold text-emerald-deep tracking-tight">
                                {STATIC_IDEAS.find(i => i.id === activeIdea)?.priceRange}
                              </p>
                              <p className="text-xs text-charcoal/40 mt-1">Per individual unit / engagement</p>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-8">
                             <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                              <h5 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-600 mb-3">
                                <ShieldCheck size={14} /> Fatal Weakness
                              </h5>
                              <p className="text-red-900 font-medium leading-relaxed">{getCritique(activeIdea).flaw}</p>
                            </div>

                            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                              <h5 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">
                                <TrendingUp size={14} /> Necessary Pivot
                              </h5>
                              <p className="text-emerald-900 font-medium leading-relaxed">{getCritique(activeIdea).fix}</p>
                            </div>
                          </div>
                        )}

                        <div className="space-y-8">
                          <div className="bg-white/50 backdrop-blur-sm p-8 rounded-3xl border border-white">
                            <h5 className="text-xs font-bold uppercase tracking-widest text-emerald-deep mb-6">Execution Strategy</h5>
                            <ul className="space-y-4">
                              {STATIC_IDEAS.find(i => i.id === activeIdea)?.strategy.split('. ').map((step, idx) => (
                                <li key={idx} className="flex gap-4">
                                  <span className={`flex-shrink-0 w-6 h-6 rounded-full ${showAudit ? 'bg-charcoal' : 'bg-emerald-deep'} text-white text-[10px] font-bold flex items-center justify-center`}>
                                    {idx + 1}
                                  </span>
                                  <span className="text-sm text-charcoal/70 leading-relaxed">{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl shadow-2xl border border-gold/10 overflow-hidden"
            >
              <div className="p-8 lg:p-12 border-b border-gold/10 bg-emerald-deep text-white">
                <h3 className="font-serif text-3xl font-bold mb-2">Bespoke Strategy Engine</h3>
                <p className="text-white/60">Provide context to generate high-precision luxury gifting concepts.</p>
              </div>

              <form onSubmit={handleConsultSubmit} className="p-8 lg:p-12 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Gifting Budget Range</label>
                    <select 
                      value={budget} 
                      onChange={e => setBudget(e.target.value)}
                      required
                      className="w-full bg-[#F9F7F2] border border-gold/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 font-medium hover:border-gold transition-colors"
                    >
                      <option value="">Select Range</option>
                      <option value="Under ₹50,000">Premium (Under ₹50,000)</option>
                      <option value="₹50,000 - ₹2,00,000">Luxury (₹50,000 - ₹2,00,000)</option>
                      <option value="Above ₹2,0,0,000">Ultra-Luxury (Above ₹2,00,000)</option>
                      <option value="Bespoke/Unlimited">Bespoke (Unlimited)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">The Occasion</label>
                    <select 
                      value={occasion} 
                      onChange={e => setOccasion(e.target.value)}
                      required
                      className="w-full bg-[#F9F7F2] border border-gold/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 font-medium hover:border-gold transition-colors"
                    >
                      <option value="">Select Occasion</option>
                      <option value="Royal Wedding / High-Profile Engagement">Royal Wedding / Engagement</option>
                      <option value="Corporate VIP / Boardroom Diplomacy">Corporate / Boardroom</option>
                      <option value="Festival Milestone (Diwali/Eid/Christmas)">Festival Milestone</option>
                      <option value="Legacy Achievement / Lifetime Award">Legacy Achievement</option>
                      <option value="Personal / Ultra-Exclusive Milestone">Personal Milestone</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Recipient Profile (Lifestyle / Personality / Rare Interests)</label>
                  <textarea 
                    value={targetPerson}
                    onChange={e => setTargetPerson(e.target.value)}
                    required
                    placeholder="e.g. 3rd-generation industrialist, art patron, collector of rare manuscripts, enjoys spiritual retreats in Bhutan."
                    rows={4}
                    className="w-full bg-[#F9F7F2] border border-gold/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 font-medium hover:border-gold transition-colors"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-charcoal text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-deep transition-all disabled:opacity-50 group"
                >
                  {loading ? (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="animate-spin" size={20} /> 
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={Math.floor(Date.now() / 2000) % 3}
                          initial={{ y: 5, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -5, opacity: 0 }}
                        >
                          {['Analyzing HNI Segments...', 'Sourcing Global Exclusives...', 'Synthesizing Strategic Concepts...'][Math.floor(Date.now() / 2000) % 3]}
                        </motion.span>
                      </AnimatePresence>
                    </motion.div>
                  ) : (
                    <><Gem size={20} className="group-hover:scale-110 transition-transform" /> Generate Elite Strategy</>
                  )}
                </button>
              </form>

              <AnimatePresence>
                {tailoredIdeas.length > 0 && !loading && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-8 lg:p-12 bg-[#F9F7F2] border-t border-gold/10"
                  >
                    <div className="flex items-center justify-between mb-8">
                      <h4 className="font-serif text-2xl font-bold text-emerald-deep">Generated Blueprints</h4>
                      <button 
                        onClick={() => setTailoredIdeas([])}
                        className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 flex items-center gap-1 hover:text-charcoal transition-colors"
                      >
                        <RefreshCw size={12} /> Clear Results
                      </button>
                    </div>

                    <div className="grid gap-6">
                      {tailoredIdeas.map((idea, idx) => (
                        <motion.div 
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="bg-white p-6 rounded-2xl border border-gold/10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
                        >
                          <div className="flex flex-wrap items-center gap-2 mb-4">
                            <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em] text-white shadow-sm flex items-center gap-1.5 ${
                              idea.profitMargin === 'High' ? 'bg-emerald-600' : idea.profitMargin === 'Medium' ? 'bg-amber-600' : 'bg-charcoal'
                            }`}>
                              <Gem size={10} /> Margin: {idea.profitMargin}
                            </div>
                            <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em] text-white shadow-sm flex items-center gap-1.5 ${
                              idea.scalability === 'High' ? 'bg-blue-600' : idea.scalability === 'Medium' ? 'bg-indigo-600' : 'bg-slate-700'
                            }`}>
                              <TrendingUp size={10} /> Scalability: {idea.scalability}
                            </div>
                            <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em] text-white shadow-sm flex items-center gap-1.5 ${
                              idea.effortLevel === 'High' ? 'bg-red-600' : idea.effortLevel === 'Medium' ? 'bg-orange-600' : 'bg-teal-700'
                            }`}>
                               <RefreshCw size={10} /> Effort: {idea.effortLevel}
                            </div>
                          </div>
                          
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                            <div className="flex-1 space-y-4">
                              <div className="space-y-1">
                                <h5 className="font-serif text-2xl font-bold text-charcoal">{idea.name}</h5>
                                <p className="text-[10px] uppercase font-bold text-emerald-deep tracking-wider flex items-center gap-2">
                                  <Wallet size={12} /> {idea.priceRange}
                                </p>
                              </div>

                              <div className="grid md:grid-cols-2 gap-6 pt-2">
                                <div className="space-y-2">
                                  <h6 className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest flex items-center gap-1.5">
                                    <Sparkles size={12} className="text-gold" /> Concept & Strategy
                                  </h6>
                                  <p className="text-sm text-charcoal/70 leading-relaxed font-light">
                                    {idea.strategy}
                                  </p>
                                </div>
                                <div className="space-y-2">
                                  <h6 className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest flex items-center gap-1.5">
                                    <Heart size={12} className="text-emerald-deep" /> Emotional Appeal
                                  </h6>
                                  <p className="text-sm text-charcoal/70 leading-relaxed italic">
                                    {idea.emotionalAppeal}
                                  </p>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-4 pt-4 border-t border-gold/5">
                                <div className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">
                                  Segment: <span className="text-charcoal">{idea.targetAudience}</span>
                                </div>
                              </div>
                            </div>

                            <div className="md:w-1/3 bg-[#F9F7F2] p-6 rounded-xl border border-gold/5 flex flex-col justify-center">
                              <h6 className="text-[10px] font-bold text-emerald-deep uppercase mb-3 flex items-center gap-2">
                                <TrendingUp size={14} /> The Strategic Edge
                              </h6>
                              <p className="text-xs italic text-charcoal/60 leading-relaxed">
                                "{idea.whyItSells}"
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      )}

      {/* Strategic Summary (Common) */}
      <section className="py-20 px-6 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="font-serif text-4xl font-bold mb-4">Consultant's Final Word</h3>
            <p className="text-white/40">The 3 Pillars of Indian Luxury Strategy</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Cultural Resonance', desc: 'HNIs are moving away from Western clones towards "Indian Modernity".' },
              { title: 'Service Over Object', desc: 'The delivery of the gift (the story, the box, the hand-delivery) is 60% of the value.' },
              { title: 'Digital Discretion', desc: 'High-end B2B gifting relies on private networks rather than mass advertising.' }
            ].map((pillar, i) => (
              <div key={i} className="p-10 bg-white/5 rounded-3xl border border-white/10 text-center hover:bg-white/10 transition-all">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center text-gold mx-auto mb-6">
                  {i === 0 ? <Heart size={24} /> : i === 1 ? <Briefcase size={24} /> : <ShieldCheck size={24} />}
                </div>
                <h4 className="font-serif text-xl font-bold mb-4">{pillar.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gold/10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-deep rounded flex items-center justify-center text-gold">
              <Briefcase size={16} />
            </div>
            <span className="font-serif font-bold text-xl">EliteGift</span>
          </div>
          <p className="text-xs text-charcoal/40">© 2024 Premium Gifting Consulting. All rights reserved.</p>
          <div className="flex gap-4">
            <button className="text-xs font-bold uppercase tracking-widest text-emerald-deep">Privacy Policy</button>
            <button className="text-xs font-bold uppercase tracking-widest text-emerald-deep">Contact Consultant</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
