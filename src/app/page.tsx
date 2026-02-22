import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProperties from "@/components/FeaturedProperties";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedProperties />

      {/* Why Choose Us Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-indigo-600 font-bold uppercase tracking-[0.2em] text-xs mb-3 block">Our Values</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Why Choose BINA24?</h2>
            <p className="text-slate-500 text-lg">We provide a seamless experience for both buyers and sellers, ensuring every transaction is smooth and transparent.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Guidance',
                desc: 'Our experienced agents provide professional advice to help you make informed decisions about your property investments.',
                icon: '🏆'
              },
              {
                title: 'Wide Property Range',
                desc: 'From luxury villas to affordable apartments, we have an extensive portfolio of properties to suit every need and budget.',
                icon: '🌍'
              },
              {
                title: 'Transparent Process',
                desc: 'We believe in complete transparency throughout the buying or selling process, ensuring peace of mind for all parties.',
                icon: '🛡️'
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
