"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Send, Loader2, Mail } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSuccess(true);
        reset();
      } else {
        console.error("Failed to send message");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setIsSuccess(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's <span className="text-brand-cyan">Connect</span></h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">Looking to elevate your next project or build a highly scalable team? Reach out.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Direct Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass-panel p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-2">My Inbox is Open</h3>
              <p className="text-foreground/70 mb-8">
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>

              <div className="space-y-6">
                <a href="mailto:info@venu.us" className="flex items-center gap-4 text-foreground/80 hover:text-brand-cyan transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-foreground/50">Email</span>
                    <span className="font-medium">info@venu.us</span>
                  </div>
                </a>
                <a href="https://www.linkedin.com/in/venu-dindigala/" target="_blank" className="flex items-center gap-4 text-foreground/80 hover:text-brand-purple transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </div>
                  <div>
                    <span className="block text-sm text-foreground/50">LinkedIn</span>
                    <span className="font-medium">in/venu-dindigala</span>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 glass-panel p-8 md:p-12 rounded-[2.5rem]"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground/80">Name</label>
                  <input
                    {...register("name")}
                    id="name"
                    disabled={isSubmitting}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/20 focus:outline-none focus:border-brand-cyan transition-colors"
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground/80">Email</label>
                  <input
                    {...register("email")}
                    id="email"
                    type="email"
                    disabled={isSubmitting}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/20 focus:outline-none focus:border-brand-cyan transition-colors"
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground/80">Message</label>
                <textarea
                  {...register("message")}
                  id="message"
                  disabled={isSubmitting}
                  rows={5}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/20 focus:outline-none focus:border-brand-cyan transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all overflow-hidden relative group disabled:opacity-70 disabled:cursor-not-allowed bg-white text-black hover:bg-brand-cyan hover:text-black"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : isSuccess ? (
                  <span className="text-green-600">Message Sent!</span>
                ) : (
                  <>
                    Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
