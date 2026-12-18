"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-teal-700 to-sky-700 px-4 py-20 text-white">
      <div className="mx-auto max-w-4xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold md:text-5xl"
        >
          Find the Right Specialist, Book in Minutes
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-lg text-teal-50"
        >
          Verified doctors, clear schedules and secure payment in one place.
        </motion.p>

        <motion.form
          action="/specialists"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex flex-col gap-3 rounded-xl bg-white p-3 md:flex-row"
        >
          <input
            name="specialty"
            placeholder="Specialty (e.g. Cardiology)"
            className="flex-1 rounded-lg border border-slate-200 px-4 py-3 text-slate-800"
          />
          <input
            name="city"
            placeholder="City (e.g. Dhaka)"
            className="flex-1 rounded-lg border border-slate-200 px-4 py-3 text-slate-800"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-lg bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700"
          >
            Search
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}