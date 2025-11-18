import React from 'react';
import { Check, Star, Book, Lock, Shield, Clock, ChevronDown, Feather } from 'lucide-react';

const SalesPage: React.FC = () => {
  return (
    <div className="bg-mystic-950 text-slate-200 font-sans selection:bg-gold-500 selection:text-mystic-900">
      
      {/* Sticky Header */}
      <nav className="sticky top-0 z-50 bg-mystic-950/90 backdrop-blur-lg border-b border-mystic-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-mystic-900 font-serif font-bold text-lg">S</div>
            <span className="font-serif font-semibold tracking-wide text-white uppercase text-sm md:text-base">Il Sussurro delle Anime Antiche</span>
          </div>
          <button 
            onClick={() => document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gold-500 hover:bg-gold-400 text-mystic-950 px-5 py-2 rounded-full text-sm font-bold transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)]"
          >
            Accedi alla Guida
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-20 grayscale mix-blend-overlay" 
            alt="Notte italiana" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-mystic-950 via-mystic-900/90 to-mystic-950"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-mystic-800/50 border border-mystic-700 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-green-400 text-xs font-bold tracking-widest uppercase">Analisi Completata</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-white mb-8 leading-tight">
            IL SUSSURRO DELLE <br />
            <span className="text-white italic">ANIME ANTICHE</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-mystic-200 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
            Hai sbloccato il tuo profilo onirico. Scopri la guida definitiva per ascoltare la voce di chi ti protegge mentre dormi.
          </p>

          <div className="flex flex-col items-center gap-4">
            <button 
              onClick={() => document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-mystic-950 font-bold text-xl px-10 py-5 rounded-full transition-all transform hover:scale-105 shadow-[0_0_40px_rgba(245,158,11,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Ricevi il Messaggio <ChevronDown className="group-hover:translate-y-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* The Problem / Agitation */}
      <section className="py-24 px-6 bg-mystic-950 relative">
        <div className="max-w-3xl mx-auto">
          <p className="font-serif text-gold-500 text-xl italic mb-6 text-center">"Chi non capisce i propri sogni, cammina bendato nella vita."</p>
          
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-8 leading-snug">
            Perché ti senti inquieto al risveglio?
          </h2>
          
          <div className="prose prose-lg prose-invert text-mystic-200">
            <p>
              Succede a tutti. Un'immagine vivida, un volto che non vedevi da anni, una sensazione di caduta. 
              La mente moderna ti dice: "È solo un sogno".
            </p>
            <p>
              <strong className="text-white">Ma il tuo istinto sa che non è vero.</strong>
            </p>
            <p>
              Nell'antica tradizione italiana, il sogno non è un'illusione. È un luogo d'incontro. 
              Ignorare questi segnali significa chiudere la porta in faccia a chi cerca di aiutarti, avvisarti o guidarti dall'altra parte.
            </p>
          </div>

          <div className="mt-12 bg-mystic-900 p-8 rounded-2xl border border-mystic-700 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gold-500"></div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Shield className="text-gold-500" size={20} />
              Il Silenzio è Pericoloso
            </h3>
            <p className="text-mystic-300">
              Quando ignori i sogni troppo a lungo, essi smettono di arrivare. Perdi la connessione con la tua intuizione più profonda e resti solo contro le difficoltà della vita.
            </p>
          </div>
        </div>
      </section>

      {/* The Solution - Text Only / Copy Focused */}
      <section className="py-24 px-6 bg-gradient-to-b from-mystic-900 to-mystic-950">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          
          {/* Replaced Image with Copy */}
          <div className="relative order-2 md:order-1 bg-mystic-800/40 p-10 rounded-3xl border border-mystic-700/50 backdrop-blur-sm">
            <Feather className="text-gold-500 mb-6 opacity-80" size={40} />
            <h3 className="text-2xl font-serif font-bold text-white mb-6 leading-snug">
              "Il segreto non è nei libri.<br/>È nel sangue."
            </h3>
            <div className="space-y-4 text-mystic-200 font-light leading-relaxed">
              <p>
                Per generazioni, questo sapere non è mai stato scritto. Veniva tramandato solo a voce, da nonna a nipote, nel silenzio delle cucine italiane quando il resto del mondo dormiva.
              </p>
              <p>
                Era una conoscenza pericolosa per alcuni, sacra per altri. Metterlo su carta è stato un rischio. Ma era necessario.
              </p>
              <p>
                Perché oggi abbiamo perso l'alfabeto dei sogni. Questa guida non è un semplice manuale: <strong>è la voce di chi ti ha amato prima ancora che tu nascessi</strong>, che torna a guidarti attraverso le ombre della notte.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-mystic-700/50 flex items-center gap-4">
               <div className="h-px w-10 bg-gold-500"></div>
               <span className="text-sm text-gold-400 uppercase tracking-widest">Eredità Antica</span>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <h2 className="text-gold-500 font-bold tracking-wider uppercase text-sm mb-4">Non solo un libro</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Il Sussurro delle <br/>Anime Antiche
            </h3>
            <p className="text-lg text-mystic-200 mb-8">
              Abbiamo recuperato i frammenti di una tradizione millenaria per darti la chiave di lettura che ti manca.
            </p>
            
            <ul className="space-y-6">
              {[
                { title: "Linguaggio dei Simboli", desc: "Ogni oggetto nel tuo sogno è una parola. Impara a leggere le frasi intere." },
                { title: "Il Contatto Reale", desc: "Come distinguere un sogno generato dall'ansia da una visita reale di un caro defunto." },
                { title: "Avvertimenti e Presagi", desc: "Riconoscere i segnali di pericolo prima che si manifestino nella realtà." },
                { title: "Protezione Notturna", desc: "Piccoli rituali dimenticati per dormire sereni e allontanare le ombre." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="mt-1 w-8 h-8 rounded-full bg-mystic-800 border border-mystic-700 flex items-center justify-center flex-shrink-0 text-gold-500">
                    <Check size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{item.title}</h4>
                    <p className="text-mystic-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The Offer */}
      <section id="offer" className="py-24 px-6 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-mystic-800 via-mystic-900 to-mystic-950 opacity-50"></div>

        <div className="max-w-md md:max-w-4xl mx-auto bg-mystic-900/90 backdrop-blur-xl border border-gold-500/30 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.7)] overflow-hidden relative z-10">
          
          <div className="bg-gradient-to-r from-mystic-800 to-mystic-700 p-3 text-center border-b border-mystic-600">
            <p className="text-gold-400 font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2">
              <Clock size={16} /> Offerta Limitata
            </p>
          </div>

          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-mystic-800 flex flex-col justify-center">
              <h3 className="text-3xl font-serif font-bold text-white mb-2">Il Sussurro delle Anime Antiche</h3>
              <p className="text-mystic-400 mb-8 italic">Edizione Digitale (PDF)</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-mystic-300">
                  <span>Prezzo Standard</span>
                  <span className="line-through text-mystic-500">€37.00</span>
                </div>
                <div className="h-px bg-mystic-700 my-2"></div>
                <div className="flex justify-between items-center font-bold text-white text-xl">
                  <span>Prezzo Oggi</span>
                  <span className="text-gold-500">€11,99</span>
                </div>
              </div>

              <div className="flex items-end gap-3 mb-2">
                <span className="text-5xl font-bold text-white">€11</span>
                <span className="text-2xl font-bold text-gold-500 mb-1">,99</span>
              </div>
              <p className="text-green-400 text-sm mb-8">Accesso Immediato</p>
            </div>

            <div className="p-8 md:p-12 bg-mystic-800/20 flex flex-col justify-center">
              <ul className="space-y-5 mb-10">
                <li className="flex items-center gap-3 text-mystic-200">
                  <Book size={20} className="text-gold-500" />
                  <span>Manuale Completo (PDF)</span>
                </li>
                <li className="flex items-center gap-3 text-mystic-200">
                  <Lock size={20} className="text-gold-500" />
                  <span>Pagamento Sicuro 100%</span>
                </li>
                <li className="flex items-center gap-3 text-mystic-200">
                  <Feather size={20} className="text-gold-500" />
                  <span>Tradizione Originale</span>
                </li>
              </ul>

              <button className="w-full bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-mystic-950 font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-gold-500/20 transition-all transform hover:-translate-y-1 mb-6 flex items-center justify-center gap-2 text-lg">
                Scarica la Guida Ora
                <ChevronDown size={20} />
              </button>
              
              <div className="flex justify-center gap-4 text-[10px] text-mystic-500 uppercase tracking-wider text-center">
                <span>Garanzia 7 Giorni</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-mystic-950 text-mystic-600 py-12 text-center text-sm border-t border-mystic-900">
        <div className="max-w-4xl mx-auto px-6">
          <p className="font-serif text-mystic-400 text-lg mb-4">Il Sussurro delle Anime Antiche</p>
          <p className="mb-8 max-w-lg mx-auto">
            Questo sito è a scopo di intrattenimento culturale.
          </p>
          <div className="flex justify-center gap-6 mb-4">
            <a href="#" className="hover:text-gold-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Termini</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Contatti</a>
          </div>
          <p>&copy; {new Date().getFullYear()} Tutti i diritti riservati.</p>
        </div>
      </footer>
    </div>
  );
};

export default SalesPage;