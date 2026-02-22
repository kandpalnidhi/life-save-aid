"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/ui/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Hospital, AlertCircle } from "lucide-react";

export default function HospitalsPage() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="bg-red-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Nearby Hospitals
        </h1>
        <p className="mt-3 text-lg opacity-90">
          Find hospitals and emergency medical services around Bhimtal
        </p>
      </section>

      {/* SEARCH UI */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">
          <h2 className="text-2xl font-bold text-red-600 mb-6 text-center">
            Search Hospitals
          </h2>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Enter area (e.g. Bhimtal, Nainital)"
              className="flex-1 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <Button className="bg-red-600 hover:bg-red-700 px-8">
              Search
            </Button>
          </div>

          <p className="text-sm text-gray-500 text-center mt-4">
            Showing nearby hospitals based on your search
          </p>
        </div>
      </section>

      {/* RESULTS */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">

          {/* CARD 1 */}
          <Card className="p-6">
            <Hospital className="text-red-600 mb-3" size={32} />
            <h3 className="font-bold text-lg">
              Community Health Center, Bhimtal
            </h3>
            <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
              <MapPin size={14} /> Bhimtal, Uttarakhand
            </p>

            <p className="mt-2 text-sm">
              Emergency: <span className="text-green-600 font-semibold">Available</span>
            </p>

            <Button className="mt-4 w-full bg-red-600 hover:bg-red-700">
              <Phone size={16} className="mr-2" /> Call Hospital
            </Button>
          </Card>

          {/* CARD 2 */}
          <Card className="p-6">
            <Hospital className="text-red-600 mb-3" size={32} />
            <h3 className="font-bold text-lg">
              B.D. Pandey District Hospital
            </h3>
            <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
              <MapPin size={14} /> Nainital (Approx. 22 km)
            </p>

            <p className="mt-2 text-sm">
              Emergency: <span className="text-green-600 font-semibold">Available</span>
            </p>

            <Button className="mt-4 w-full bg-red-600 hover:bg-red-700">
              <Phone size={16} className="mr-2" /> Call Hospital
            </Button>
          </Card>

          {/* CARD 3 */}
          <Card className="p-6">
            <Hospital className="text-red-600 mb-3" size={32} />
            <h3 className="font-bold text-lg">
              Sushila Tiwari Government Hospital
            </h3>
            <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
              <MapPin size={14} /> Haldwani (Approx. 30 km)
            </p>

            <p className="mt-2 text-sm">
              Emergency: <span className="text-green-600 font-semibold">Available</span>
            </p>

            <Button className="mt-4 w-full bg-red-600 hover:bg-red-700">
              <Phone size={16} className="mr-2" /> Call Hospital
            </Button>
          </Card>

        </div>
      </section>

      {/* EMERGENCY NOTICE */}
      <section className="bg-red-100 py-6 text-center">
        <p className="text-red-700 font-semibold flex justify-center items-center gap-2">
          <AlertCircle size={18} />
          In case of a life-threatening emergency, contact local emergency services immediately.
        </p>
      </section>

      <Footer />
    </>
  );
}