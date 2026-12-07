"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";
import { SCHOOL_INFO } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Loader2, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const phone = SCHOOL_INFO.whatsapp.replace(/\D/g, "");
  const waMessage = encodeURIComponent(
    "Hello, I have an enquiry about Rana Pratap Higher Secondary School."
  );

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Get in Touch With Our Team"
        subtitle="We are here to answer your questions about admissions, academics and school life."
        crumbs={[{ label: "Contact Us" }]}
      />

      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact info */}
            <div className="space-y-5">
              {[
                {
                  Icon: MapPin,
                  title: "School Address",
                  content: SCHOOL_INFO.address,
                  link: null,
                  color: "bg-[#142B4A]/8 text-[#142B4A]",
                },
                {
                  Icon: Phone,
                  title: "Phone",
                  content: SCHOOL_INFO.phone,
                  link: `tel:${SCHOOL_INFO.phone}`,
                  color: "bg-[#E99A35]/15 text-[#E99A35]",
                },
                {
                  Icon: Mail,
                  title: "Email",
                  content: SCHOOL_INFO.email,
                  link: `mailto:${SCHOOL_INFO.email}`,
                  color: "bg-[#315C46]/12 text-[#315C46]",
                },
                {
                  Icon: Clock,
                  title: "Office Hours",
                  content: SCHOOL_INFO.timings,
                  link: null,
                  color: "bg-[#142B4A]/8 text-[#142B4A]",
                },
              ].map(({ Icon, title, content, link, color }) => (
                <div
                  key={title}
                  className="bg-white rounded-xl p-5 border border-[#142B4A]/8 flex gap-4"
                >
                  <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[#142B4A] font-semibold text-sm">{title}</div>
                    {link ? (
                      <a href={link} className="text-[#252B32]/65 text-sm hover:text-[#E99A35] transition-colors">
                        {content}
                      </a>
                    ) : (
                      <div className="text-[#252B32]/65 text-sm">{content}</div>
                    )}
                  </div>
                </div>
              ))}

              {/* WhatsApp button */}
              <a
                href={`https://wa.me/${phone}?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] text-white rounded-xl p-5 font-semibold hover:bg-[#1db954] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-white rounded-2xl p-6 sm:p-12 border border-[#142B4A]/8 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#142B4A] mb-3">
                    Message Received!
                  </h3>
                  <p className="text-[#252B32]/65 max-w-md text-sm leading-relaxed">
                    Thank you for reaching out. We will respond within one working day.
                  </p>
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-5 sm:p-8 border border-[#142B4A]/8">
                  <h2 className="font-serif text-xl font-bold text-[#142B4A] mb-6">
                    Send a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
                          Your Name *
                        </label>
                        <input
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          type="text"
                          placeholder="Full name"
                          className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
                          Contact Number
                        </label>
                        <input
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          type="tel"
                          placeholder="Mobile number"
                          className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35]"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
                          Email Address
                        </label>
                        <input
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          type="email"
                          placeholder="Optional"
                          className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
                          Subject *
                        </label>
                        <input
                          name="subject"
                          required
                          value={form.subject}
                          onChange={handleChange}
                          type="text"
                          placeholder="e.g. Admission enquiry"
                          className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        required
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Write your message here..."
                        className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-primary justify-center py-4"
                      style={{ background: "#142B4A", borderColor: "#142B4A" }}
                    >
                      {loading ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                      ) : (
                        <><Send className="w-4 h-4" /> Send Message</>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mt-10 rounded-2xl overflow-hidden border border-[#142B4A]/12 bg-[#315C46]/10 h-56 sm:h-72 flex items-center justify-center">
            <div className="text-center px-4">
              <MapPin className="w-10 h-10 text-[#142B4A]/30 mx-auto mb-3" />
              <p className="text-[#252B32]/50 text-sm">
                Google Maps embed will appear here once the school address is confirmed.
              </p>
              <p className="text-[#252B32]/35 text-xs mt-1">
                Replace the SCHOOL_INFO.mapsEmbed value in lib/data.ts with the actual Google Maps embed URL.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
