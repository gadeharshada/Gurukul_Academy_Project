import React from 'react';
import { Award, Users, BookOpen, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (view: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {

  const handleScrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-200 transition-colors duration-300">

      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-gradient-to-br from-slate-100 via-white to-amber-50 dark:from-slate-900 dark:to-slate-950 py-20 overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 dark:opacity-10 bg-[] bg-cover"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="w-full md:w-2/3 lg:w-1/2">

            <span className="inline-block bg-amber-500 text-slate-900 font-bold px-3 py-1 rounded mb-6 text-sm shadow-sm">
              ADMISSIONS OPEN 2025-26
            </span>

            <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6">
              Modern Education <br />
              <span className="text-amber-500 dark:text-amber-400">
                Ancient Values
              </span>
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-lg">
              Comprehensive coaching for Grade 10-12, JEE, NEET, and MHTCET.
              We provide a nurturing environment to help you ace your competitive exams.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => onNavigate('auth-student')}
                className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-4 rounded-xl transition shadow-lg"
              >
                Join as Student
              </button>

              <button
                type="button"
                onClick={handleScrollToAbout}
                className="bg-white border border-slate-200 hover:bg-slate-100 dark:bg-white/10 dark:border-white/10 dark:hover:bg-white/20 font-bold px-8 py-4 rounded-xl transition backdrop-blur-md"
              >
                Explore Classes
              </button>
            </div>

          </div>
        </div>
      </section>


      {/* ================= STATS SECTION ================= */}
      <section className="bg-amber-500 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

            {[
              { value: '5000+', label: 'Students Taught' },
              { value: '95%', label: 'Success Rate' },
              { value: '20+', label: 'Expert Faculty' },
              { value: '10+', label: 'Years Excellence' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-slate-800 font-medium">{stat.label}</div>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* ================= EXAMS SECTION ================= */}
      <section id="exams" className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 text-center">

          <h2 className="text-3xl font-serif font-bold mb-4">
            Exam Specializations
          </h2>

          <p className="text-slate-500 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
            Focused preparation modules designed by subject matter experts.
          </p>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                title: 'JEE Main & Advanced',
                desc: 'Comprehensive engineering entrance coaching with daily practice papers.',
                icon: <Award className="text-blue-500" />,
              },
              {
                title: 'NEET (Medical)',
                desc: 'Intensive biology and chemistry focus with modern lab simulations.',
                icon: <Users className="text-emerald-500" />,
              },
              {
                title: 'MHTCET & Boards',
                desc: 'Balanced approach for state entrance and school final examinations.',
                icon: <BookOpen className="text-amber-500" />,
              },
            ].map((exam, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-all duration-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center mb-6">
                  {exam.icon}
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {exam.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400">
                  {exam.desc}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
<section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
  <div className="max-w-6xl mx-auto px-4">

    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl font-serif font-bold mb-6">
        About Gurukul Academy
      </h2>

      <p className="text-slate-600 dark:text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
        We blend traditional teaching values with modern technology and focus on conceptual clarity.
        Our mission is to build strong academic foundations while nurturing character and discipline.
      </p>
    </div>

    {/* Teachers Section */}
    <div className="grid md:grid-cols-3 gap-8">

      {/* Teacher 1 */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-2xl font-bold text-amber-600 dark:text-amber-400">
          
        </div>
        <h3 className="text-xl font-bold mb-2">Prof. J. R. Chavan</h3>
        <p className="text-amber-500 font-semibold mb-2">Biology Faculty</p>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          16+ Years of Experience 
        </p>
      </div>

      {/* Teacher 2 */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-2xl font-bold text-emerald-600 dark:text-emerald-400">
          
        </div>
        <h3 className="text-xl font-bold mb-2">Prof. S. B. Nikam</h3>
        <p className="text-emerald-500 font-semibold mb-2">Physics Faculty</p>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          13+ Years of Experience 
        </p>
      </div>

      {/* Teacher 3 */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-2xl font-bold text-blue-600 dark:text-blue-400">
          
        </div>
        <h3 className="text-xl font-bold mb-2">prof. R. M. Shinde</h3>
        <p className="text-blue-500 font-semibold mb-2">Mathematics Faculty</p>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          10+ Years of Experience 
        </p>
      </div>

    </div>
  </div>
</section>


      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-white pt-20 pb-10 border-t border-slate-200 dark:border-white/5 transition-colors duration-300">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                  <span className="text-slate-900 font-serif text-lg font-bold">G</span>
                </div>
                <span className="font-serif text-xl font-bold tracking-tight">
                  Gurukul Academy
                </span>
              </div>

              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Empowering students through holistic education and character building.
                Join our community of learners today.
              </p>

              <div className="flex gap-4">
  
  {/* Instagram */}
  <a
    href="https://www.instagram.com/reel/DUvLnNyCZSf/?utm_source=ig_web_copy_link"
    target="_blank"
    rel="noopener noreferrer"
    className="p-2 bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-full hover:bg-amber-500 hover:text-slate-900 transition-all"
  >
    <Instagram size={18} />
  </a>

  {/* Twitter */}
  <a
    href="#"
    className="p-2 bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-full hover:bg-amber-500 hover:text-slate-900 transition-all"
  >
    <Twitter size={18} />
  </a>

  {/* Facebook */}
  <a
    href="#"
    className="p-2 bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-full hover:bg-amber-500 hover:text-slate-900 transition-all"
  >
    <Facebook size={18} />
  </a>

</div>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-500 dark:text-slate-400 text-sm">
                <li><a href="#about" className="hover:text-amber-500 transition-colors">About Us</a></li>
                <li><a href="#exams" className="hover:text-amber-500 transition-colors">Our Courses</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Success Stories</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Contact Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold mb-6">Courses</h4>
              <ul className="space-y-4 text-slate-500 dark:text-slate-400 text-sm">
                <li>NEET</li>
                <li>MHT-CET</li>
                <li>JEE</li>
                <li>11th, 12th Science</li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold mb-6">Contact Info</h4>
              <ul className="space-y-4 text-slate-500 dark:text-slate-400 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-amber-500 shrink-0" />
                  <span>Yeola Road,near VP collage, Vaijapur 423701</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-amber-500 shrink-0" />
                  <span>+91 7276021000, +91 9420410081, +91 7038703038</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-amber-500 shrink-0" />
                  <span>hello@gurukulclasses.edu</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs uppercase tracking-widest font-bold">
            <div className="flex gap-8">
              <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default LandingPage;