
import React from 'react';

// --- DATA ---
const persona = {
  name: "Bachtiar Aryansyah Putra",
  role: "Graphic Design Student & Freelancer",
  image: "https://picsum.photos/seed/bachtiar/200",
  bio: "Mahasiswa Desain Grafis yang telah terjun di dunia videografi dan fotografi profesional sebagai freelancer selama lebih dari empat tahun. Memilih Desain Grafis untuk memperdalam fondasi konseptual dan teori di balik komunikasi visual.",
  demographics: {
    age: "20",
    location: "Sidoarjo, Indonesia",
    education: "UNESA, Desain Grafis (Semester 3)",
  },
  personality: ["Kreatif", "Proaktif", "Profesional"],
  goals: [
    "Menguasai motion graphics tingkat lanjut.",
    "Mengembangkan bisnisnya (Arstate.Cinema) menjadi creative agency.",
    "Membangun tim yang solid untuk menangani proyek yang lebih besar."
  ],
  frustrations: [
    "Menyeimbangkan tuntutan akademis dengan pekerjaan freelance.",
    "Waktu rendering video yang lama dan software yang sering crash.",
    "Sulit menemukan inspirasi orisinal di tengah tren yang seragam."
  ],
  motto: "Gagasan tanpa eksekusi hanyalah angan-angan.",
  inspirations: ["Pinterest", "TikTok", "Instagram"],
};

// --- HELPER COMPONENTS (Defined outside App to prevent re-creation on re-renders) ---

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, children, className = '' }) => (
  <div className={`bg-white/50 backdrop-blur-md p-6 rounded-2xl border border-white/30 shadow-sm h-full ${className}`}>
    <h2 className="text-xl font-bold text-slate-800 mb-4 tracking-wide">{title}</h2>
    <div>{children}</div>
  </div>
);

interface ListItemProps {
  children: React.ReactNode;
}

const ListItem: React.FC<ListItemProps> = ({ children }) => (
  <li className="flex items-start mb-2">
    <svg className="w-4 h-4 mr-3 mt-1 flex-shrink-0 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    <span className="text-slate-600">{children}</span>
  </li>
);

interface PillProps {
  text: string;
}
const Pill: React.FC<PillProps> = ({ text }) => (
  <span className="inline-block bg-purple-100 text-purple-800 text-sm font-medium mr-2 mb-2 px-3 py-1 rounded-full">
    {text}
  </span>
);


// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  return (
    <main className="relative h-screen w-full bg-slate-50 flex items-center justify-center p-4 sm:p-6 md:p-8 font-sans overflow-hidden">
      {/* Background Blur Elements */}
      <div className="absolute top-0 -left-40 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-40 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-20 left-20 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-4000"></div>
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
      
      <div className="w-full max-w-6xl h-full max-h-[800px] bg-white/30 backdrop-blur-xl rounded-3xl p-8 shadow-lg border border-white/50">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">

          {/* Left Column: Profile & Bio */}
          <div className="lg:col-span-1 flex flex-col items-center text-center">
            <div className="relative mb-4">
               <img src={persona.image} alt={persona.name} className="w-40 h-40 rounded-full object-cover shadow-lg border-4 border-white" />
               <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white p-2 rounded-full shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
               </div>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{persona.name}</h1>
            <p className="text-purple-700 font-medium mt-1">{persona.role}</p>
            <p className="text-slate-500 mt-4 text-sm leading-relaxed">{persona.bio}</p>
            
            <div className="w-full mt-6 text-left">
              <SectionCard title="Demographics">
                  <p className="text-slate-600 mb-2"><strong className="font-semibold text-slate-700">Usia:</strong> {persona.demographics.age}</p>
                  <p className="text-slate-600 mb-2"><strong className="font-semibold text-slate-700">Lokasi:</strong> {persona.demographics.location}</p>
                  <p className="text-slate-600"><strong className="font-semibold text-slate-700">Edukasi:</strong> {persona.demographics.education}</p>
              </SectionCard>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-2 grid grid-rows-3 gap-6 h-full">
            <div className="row-span-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                <SectionCard title="Personality">
                   <div className="flex flex-wrap">
                      {persona.personality.map(p => <Pill key={p} text={p} />)}
                   </div>
                </SectionCard>
                 <SectionCard title="Motivations & Goals">
                   <ul className="list-none">
                      {persona.goals.slice(0, 3).map((goal, i) => <ListItem key={i}>{goal}</ListItem>)}
                   </ul>
                </SectionCard>
            </div>
            <div className="row-span-1 grid grid-cols-1">
                 <SectionCard title="Frustrations">
                   <ul className="list-none">
                      {persona.frustrations.slice(0, 3).map((frustration, i) => <ListItem key={i}>{frustration}</ListItem>)}
                   </ul>
                </SectionCard>
            </div>
            <div className="row-span-1 grid grid-cols-1 text-center items-center">
              <SectionCard title="Motto" className='flex flex-col justify-center items-center'>
                <p className="text-2xl italic font-serif text-slate-700">"{persona.motto}"</p>
              </SectionCard>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
};

export default App;
