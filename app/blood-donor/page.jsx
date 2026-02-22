"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/ui/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export default function BloodDonorPage() {
  const [form, setForm] = useState({
    bloodGroup: "",
    city: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    if (!form.bloodGroup || !form.city) {
      alert("Please select blood group and city");
      return;
    }

    console.log("Searching donors for:", form);
    alert("Searching donors... (connect backend later)");
  };

  return (
    <>
      <Navbar />

      {/* HERO / PURPOSE SECTION */}
      <section className="bg-gradient-to-r from-red-500 to-red-300 text-white py-20 px-6">
        <motion.div
          className="max-w-5xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Find Blood Donors Near You
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            Every minute matters. Connect with nearby blood donors instantly
            and save lives during emergencies.
          </p>
        </motion.div>
      </section>

      {/* SEARCH SECTION */}
      <section className="py-16 px-6 bg-red-50">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-8 shadow-xl rounded-2xl">
            <h2 className="text-2xl font-bold text-red-600 mb-6 text-center">
              Search for Blood Donors
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Blood Group */}
              <select
                name="bloodGroup"
                value={form.bloodGroup}
                onChange={handleChange}
                className="border rounded-lg p-3"
              >
                <option value="">Select Blood Group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>O+</option>
                <option>O-</option>
                <option>AB+</option>
                <option>AB-</option>
              </select>

              {/* City */}
              <input
                type="text"
                name="city"
                placeholder="Enter City"
                value={form.city}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />
            </div>

            <div className="mt-8 text-center">
              <Button
                onClick={handleSearch}
                className="bg-red-600 hover:bg-red-700 px-10 py-3 rounded-full"
              >
                Search Donors
              </Button>
            </div>
          </Card>
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center shadow">
              <Image src="/Images/Blood donation-pana.png" alt="Request" width={160} height={160} className="mx-auto mb-4" />
              <h3 className="font-bold mb-2">Submit Request</h3>
              <p className="text-gray-600 text-sm">
                Enter blood group and location to raise a request.
              </p>
            </Card>

            <Card className="p-6 text-center shadow">
              <Image src="/images/doner.png" alt="Notify" width={180} height={180} className="mx-auto mb-4" />
              <h3 className="font-bold mb-2">Notify Donors</h3>
              <p className="text-gray-600 text-sm">
                Nearby registered donors are notified instantly.
              </p>
            </Card>

            <Card className="p-6 text-center shadow">
              <Image src="/images/save life.jpg" alt="Save Life" width={160} height={160} className="mx-auto mb-4" />
              <h3 className="font-bold mb-2">Save Lives</h3>
              <p className="text-gray-600 text-sm">
                Faster response leads to timely medical care.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* EMERGENCY NOTE */}
      <section className="py-10 px-6 bg-red-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-red-700 font-semibold">
            🚨 If this is a life-threatening emergency, use the SOS feature
            or contact emergency services immediately.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}