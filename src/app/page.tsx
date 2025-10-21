"use client";
import Image from "next/image";

export default function K2Info() {
  return (
    <main className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl font-extrabold mb-6">K2 — The Savage Mountain</h1>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          Welcome to the majestic world of K2 — the second-highest mountain on Earth, standing tall in the Karakoram Range of Pakistan.
        </p>
        <div className="flex justify-center mt-10">
          <Image
            src="/k2.jpg"
            alt="K2 Mountain"
            width={700}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 md:px-20 bg-slate-800/60 rounded-3xl mx-4 md:mx-20 shadow-lg">
        <h2 className="text-3xl font-bold mb-4 text-center text-emerald-400">About K2</h2>
        <p className="text-gray-200 leading-relaxed text-justify">
          K2, also known as Mount Godwin-Austen, lies on the border between Pakistan and China. 
          It rises to an astonishing height of 8,611 meters (28,251 feet) above sea level. 
          Despite being slightly shorter than Mount Everest, K2 is considered far more difficult and dangerous to climb due to its steep slopes and unpredictable weather.
        </p>
      </section>

      {/* Facts Section */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold text-emerald-400 mb-10">Amazing Facts</h2>
        <div className="grid md:grid-cols-3 gap-8 px-10">
          <div className="bg-slate-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">Height</h3>
            <p>8,611 meters (28,251 ft)</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <p>Karakoram Range, Gilgit-Baltistan, Pakistan</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">Climbing Difficulty</h3>
            <p>Extremely high — known as the "Savage Mountain"</p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 px-6 md:px-20 bg-slate-800/50 rounded-3xl mx-4 md:mx-20">
        <h2 className="text-3xl font-bold text-center text-emerald-400 mb-10">Gallery</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Image src="/k.jpg" alt="K2 View 1" width={400} height={250} className="rounded-xl" />
          <Image src="/k1.jpg" alt="K2 View 2" width={400} height={250} className="rounded-xl" />
          <Image src="/k3.jpg" alt="K2 View 3" width={400} height={250} className="rounded-xl" />
        </div>
      </section>

      {/* Contact Section */}
      <section className="text-center py-20">
        <h2 className="text-3xl font-bold text-emerald-400 mb-4">Contact Us</h2>
        <p className="text-gray-300 mb-6">
          For more information about K2 expeditions or research, reach out to us.
        </p>
        <a
          href="mailto:info@k2explorers.pk"
          className="bg-emerald-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-emerald-600 transition"
        >
          info@k2explorers.pk
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 border-t border-slate-700 mt-10">
        © 2025 K2 Information Project — Designed by Student of Dar-e-Arqam
      </footer>
    </main>
  );
}
