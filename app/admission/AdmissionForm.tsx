"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const schema = z.object({
  studentName: z.string().min(2, "Full name is required"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female", "other"], { message: "Please select gender" }),
  applyingClass: z.string().min(1, "Please select a class"),
  parentName: z.string().min(2, "Parent/Guardian name is required"),
  contactNumber: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  whatsappNumber: z.string().optional(),
  email: z.string().email("Enter a valid email address").optional().or(z.literal("")),
  previousSchool: z.string().optional(),
  address: z.string().min(5, "Please enter your address"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const CLASSES = [
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10",
  "Class 11 — Arts", "Class 11 — Science", "Class 11 — Commerce",
  "Class 12 — Arts", "Class 12 — Science", "Class 12 — Commerce",
];

export default function AdmissionForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white rounded-2xl p-12 border border-[#142B4A]/8 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-[#142B4A] mb-3">
          Enquiry Received!
        </h3>
        <p className="text-[#252B32]/70 leading-relaxed mb-6">
          Thank you for your interest in Rana Pratap Higher Secondary School. Our admissions team
          will contact you within one working day.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn-outline"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-8 border border-[#142B4A]/8">
      <h2 className="font-serif text-xl font-bold text-[#142B4A] mb-6">
        Admission Enquiry Form
      </h2>

      {status === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <p className="text-red-700 text-sm">
            Something went wrong. Please try again or contact us directly.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Student Name + DOB */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
              Student's Full Name <span className="text-red-500">*</span>
            </label>
            <input
              {...register("studentName")}
              type="text"
              placeholder="Enter full name"
              className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] transition-colors"
            />
            {errors.studentName && (
              <p className="text-red-500 text-xs mt-1">{errors.studentName.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <input
              {...register("dob")}
              type="date"
              className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] transition-colors"
            />
            {errors.dob && (
              <p className="text-red-500 text-xs mt-1">{errors.dob.message}</p>
            )}
          </div>
        </div>

        {/* Gender + Class */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
              Gender <span className="text-red-500">*</span>
            </label>
            <select
              {...register("gender")}
              className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] bg-white transition-colors"
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && (
              <p className="text-red-500 text-xs mt-1">{errors.gender.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
              Applying for Class <span className="text-red-500">*</span>
            </label>
            <select
              {...register("applyingClass")}
              className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] bg-white transition-colors"
            >
              <option value="">Select class</option>
              {CLASSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.applyingClass && (
              <p className="text-red-500 text-xs mt-1">{errors.applyingClass.message}</p>
            )}
          </div>
        </div>

        {/* Parent Name */}
        <div>
          <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
            Parent / Guardian Name <span className="text-red-500">*</span>
          </label>
          <input
            {...register("parentName")}
            type="text"
            placeholder="Enter parent or guardian name"
            className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] transition-colors"
          />
          {errors.parentName && (
            <p className="text-red-500 text-xs mt-1">{errors.parentName.message}</p>
          )}
        </div>

        {/* Contact + WhatsApp */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
              Contact Number <span className="text-red-500">*</span>
            </label>
            <div className="flex">
              <span className="bg-[#142B4A]/5 border border-r-0 border-[#142B4A]/20 rounded-l-lg px-3 py-3 text-sm text-[#252B32]/60">
                +91
              </span>
              <input
                {...register("contactNumber")}
                type="tel"
                placeholder="10-digit number"
                maxLength={10}
                className="flex-1 border border-[#142B4A]/20 rounded-r-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] transition-colors"
              />
            </div>
            {errors.contactNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.contactNumber.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
              WhatsApp Number
            </label>
            <div className="flex">
              <span className="bg-[#142B4A]/5 border border-r-0 border-[#142B4A]/20 rounded-l-lg px-3 py-3 text-sm text-[#252B32]/60">
                +91
              </span>
              <input
                {...register("whatsappNumber")}
                type="tel"
                placeholder="If different from above"
                maxLength={10}
                className="flex-1 border border-[#142B4A]/20 rounded-r-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Email + Previous school */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
              Email Address
            </label>
            <input
              {...register("email")}
              type="email"
              placeholder="Optional"
              className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] transition-colors"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
              Previous School
            </label>
            <input
              {...register("previousSchool")}
              type="text"
              placeholder="Name of last school attended"
              className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] transition-colors"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
            Current Address <span className="text-red-500">*</span>
          </label>
          <textarea
            {...register("address")}
            rows={2}
            placeholder="House / Street, Locality, City, PIN"
            className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] transition-colors resize-none"
          />
          {errors.address && (
            <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>
          )}
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
            Additional Information
          </label>
          <textarea
            {...register("message")}
            rows={3}
            placeholder="Any specific questions or information you would like to share..."
            className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35] focus:ring-1 focus:ring-[#E99A35] transition-colors resize-none"
          />
        </div>

        {/* Privacy note */}
        <p className="text-[#252B32]/50 text-xs">
          Your information is kept confidential and used only to process your admission enquiry.
          We do not share personal data with third parties.
        </p>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full btn-primary justify-center py-4 text-base"
          style={{ background: "#142B4A", borderColor: "#142B4A" }}
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Admission Enquiry"
          )}
        </button>
      </form>
    </div>
  );
}
