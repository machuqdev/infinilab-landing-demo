"use client";

import { useState } from "react";
import { ArrowDownLeft, CheckCircle2, AlertCircle, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { submitContact } from "@/lib/submit-contact";
import { motion, AnimatePresence } from "framer-motion";

const SELECT_OPTION = "__select__";

export default function ContactForm({ source = "contact-form" }: { source?: string }) {
  const t = useTranslations("contact");

  const dropdownOptionKeys = ["web", "mobile", "aiAutomation", "blockchain", "other"] as const;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    phone: "",
    services: SELECT_OPTION,
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    try {
      await submitContact({
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        service:
          formData.services === SELECT_OPTION
            ? ""
            : t(`form.servicesOptions.${formData.services}`),
        message: formData.message,
        source,
      });
      setStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        company: "",
        email: "",
        phone: "",
        services: SELECT_OPTION,
        message: "",
      });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : t("form.genericError"));
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#F0F5FF] py-16 sm:py-24">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#0052CC] rounded-full blur-[150px] opacity-[0.08]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-sky-400 rounded-full blur-[150px] opacity-[0.08]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-8 items-center">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col xl:pr-10"
          >
            <span className="mb-6 inline-flex w-fit rounded-full border border-[#0052CC]/20 bg-white px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-[#0052CC] shadow-sm">
              {t("badge")}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.15] text-[#0f172a] mb-6">
              {t("titleLine1")}
              <br />
              {t("titleLine2")}
            </h2>

            <p className="text-slate-600 mb-8 leading-relaxed text-[16px] max-w-lg">
              {t.rich("description", {
                hours: (chunks) => <strong className="text-[#0f172a]">{chunks}</strong>,
              })}
            </p>

            <div className="mb-8 pb-8 border-b border-slate-200/60">
              <a
                href="tel:+84393408989"
                className="text-[#0052CC] font-semibold text-[16px] inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-sm">
                  📞
                </span>
                {t("callUs")}
              </a>
            </div>


            <div className="mb-10">
              <h3 className="font-bold text-[#0f172a] mb-5 text-[15px]">
                {t("benefitsHeading")}
              </h3>
              <ul className="space-y-4">
                {(["productivity", "precision", "scaling"] as const).map((key, i) => (
                  <motion.li
                    key={key}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  >
                    <span className="w-5 h-5 rounded-full bg-[#0052CC] flex items-center justify-center text-white text-[10px] flex-shrink-0 mt-0.5 shadow-md shadow-[#0052CC]/30">
                      ✓
                    </span>
                    <span className="text-slate-600 text-[15px] leading-relaxed">
                      <strong className="text-[#0f172a]">{t(`benefits.${key}.label`)}</strong>{" "}
                      {t(`benefits.${key}.description`)}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>


            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white">
              <h4 className="font-bold text-[#0f172a] mb-6 text-[15px]">
                {t("nextStepsHeading")}
              </h4>
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-4 justify-between items-start">
                {(["discovery", "roadmap", "kickoff"] as const).map((key, i) => (
                  <div key={key} className="flex items-start gap-3 flex-1">
                    <span className="text-2xl font-bold text-[#0052CC] leading-none mt-0.5 opacity-80">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-[#0f172a] text-sm leading-snug mb-1">
                        {t(`nextSteps.${key}.title`)}
                      </p>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        {t(`nextSteps.${key}.description`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="flex items-center justify-center relative"
          >

            <div className="absolute inset-0 bg-white/40 blur-[80px] rounded-[40px] -z-10" />

            <div className="w-full max-w-[540px] rounded-[32px] bg-white p-8 sm:p-10 shadow-[0_20px_80px_-20px_rgba(0,82,204,0.15)] border border-slate-100">
              <div className="text-center mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-[#1a1a1a] mb-3">
                  {t("form.heading")}
                </h3>
                <div className="flex justify-center items-center">
                  <ArrowDownLeft size={20} className="text-[#0052CC]" />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">
                      {t("form.firstName")}
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="input-field bg-slate-50/50"
                      placeholder={t("form.firstNamePlaceholder")}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">
                      {t("form.lastName")}
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="input-field bg-slate-50/50"
                      placeholder={t("form.lastNamePlaceholder")}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">
                    {t("form.company")}
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="input-field bg-slate-50/50"
                    placeholder={t("form.companyPlaceholder")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">
                    {t("form.email")}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field bg-slate-50/50"
                    placeholder={t("form.emailPlaceholder")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">
                    {t("form.phone")}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field bg-slate-50/50"
                  />
                </div>

                <div className="relative">
                  <label
                    htmlFor="services"
                    className="block text-sm font-semibold text-[#1a1a1a] mb-1.5"
                  >
                    {t("form.servicesLabel")}
                  </label>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)}
                      className="w-full text-left input-field bg-slate-50/50 flex items-center justify-between focus:ring-2 focus:ring-[#0052CC]/20 focus:border-[#0052CC]/50 transition-all"
                    >
                      <span className={formData.services === SELECT_OPTION ? "text-slate-400" : "text-[#1a1a1a]"}>
                        {formData.services === SELECT_OPTION
                          ? t("form.servicesPlaceholder")
                          : t(`form.servicesOptions.${formData.services}`)}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-slate-400 transition-transform duration-300 ${isDropdownOpen ? "rotate-180 text-[#0052CC]" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute z-20 w-full mt-2 bg-white border border-slate-100 rounded-[20px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] overflow-hidden p-1.5"
                        >
                          {dropdownOptionKeys.map((optionKey) => {
                            const isSelected = formData.services === optionKey;
                            return (
                              <button
                                key={optionKey}
                                type="button"
                                onClick={() => {
                                  setFormData({ ...formData, services: optionKey });
                                  setIsDropdownOpen(false);
                                }}
                                className={`w-full text-left px-4 py-3 text-sm transition-colors flex items-center justify-between rounded-[14px] ${
                                  isSelected ? "bg-blue-50/50 text-[#0052CC] font-medium" : "text-slate-600 hover:bg-slate-50 hover:text-[#0052CC]"
                                }`}
                              >
                                {t(`form.servicesOptions.${optionKey}`)}
                                {isSelected && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                  >
                                    <CheckCircle2 size={16} className="text-[#0052CC]" />
                                  </motion.div>
                                )}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">
                    {t("form.message")}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="input-field bg-slate-50/50 resize-none"
                    placeholder={t("form.messagePlaceholder")}
                  />
                </div>

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
                  >
                    <AlertCircle
                      size={16}
                      className="mt-0.5 flex-shrink-0"
                    />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="flex items-start gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 flex-shrink-0"
                    />
                    <span>{t("form.successMessage")}</span>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center rounded-full bg-[#0052CC] px-6 py-4 text-[15px] font-semibold text-white transition-all hover:bg-[#0041A1] hover:shadow-lg hover:shadow-[#0052CC]/25 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none mt-2"
                >
                  {status === "submitting" ? t("form.submitting") : t("form.submit")}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
