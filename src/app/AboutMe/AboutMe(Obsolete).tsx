import React from "react";
import Image from "next/image";
import HImg from "@G:/WebDev/Websites/portfolio/src/Assets/HImg.png";

import {
  Code2,
  Lightbulb,
  Target,
  ArrowRight,
  Quote,
} from "lucide-react";

export default function AboutHeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f6f2ec] text-[#111827]">
      {/* Background Noise */}
      <div className="absolute inset-0 opacity-[0.04] mix-blend-multiply bg-[radial-gradient(#000_0.6px,transparent_0.6px)] [background-size:16px_16px]" />

      {/* Soft Gradient */}
      <div className="absolute -top-40 left-1/3 h-[500px] w-[500px] rounded-full bg-yellow-200/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-slate-400/10 blur-3xl" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-8 py-20">
        {/* LEFT */}
        <div className="w-full lg:w-1/2">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#c89b2b]">
            About Me
          </p>

          <h1 className="max-w-xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
            Building{" "}
            <span className="text-[#d5a221]">Ideas,</span>
            <br />
            Crafting{" "}
            <span className="text-[#d5a221]">Solutions.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-9 text-black/60">
            Passionate about designing immersive digital experiences,
            interactive systems, and visually expressive interfaces.
            I enjoy blending engineering with artistic direction to
            create products that feel both functional and cinematic.
          </p>

          {/* Feature Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <InfoCard
              icon={<Code2 size={22} />}
              title="Frontend"
              text="Creative interfaces & systems"
            />

            <InfoCard
              icon={<Lightbulb size={22} />}
              title="Problem Solving"
              text="Abstract thinking & architecture"
            />

            <InfoCard
              icon={<Target size={22} />}
              title="Growth"
              text="Always learning & iterating"
            />
          </div>

          {/* CTA */}
          <button className="group mt-12 flex items-center gap-3 rounded-2xl bg-[#111827] px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl">
            Let’s Connect
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>

          {/* Quote */}
          <div className="mt-16 max-w-md">
            <Quote className="mb-5 text-black/20" size={32} />

            <p className="text-2xl leading-relaxed text-black/75">
              Code is not just what I write,
              <br />
              it’s how I{" "}
              <span className="font-semibold text-[#c89b2b]">
                shape ideas.
              </span>
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative hidden h-screen w-1/2 items-center justify-center lg:flex">
          {/* Big Shape */}
          <div className="absolute bottom-0 right-[-10%] h-[650px] w-[650px] rounded-t-[45%] rounded-b-none bg-[#111b2f]" />

          {/* Brush Strokes */}
          <div className="absolute right-24 top-28 h-[280px] w-[240px] rotate-[-18deg] rounded-[30px] bg-[#d8a41e]/80 blur-[2px]" />

          <div className="absolute right-16 top-40 h-[350px] w-[200px] rotate-[25deg] rounded-[40px] bg-[#1f2b45]/80 mix-blend-multiply blur-sm" />

          <div className="absolute right-36 top-44 h-[220px] w-[160px] rotate-[10deg] rounded-[30px] bg-white/40 blur-sm" />

          {/* Rings */}
          <div className="absolute right-40 top-52 h-48 w-48 rounded-full border border-black/30" />

          <div className="absolute left-10 top-24 h-32 w-32 rounded-full border border-white/50" />

          {/* Grid Pattern */}
          <div className="absolute right-20 top-40 grid grid-cols-5 gap-4 opacity-50">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={i}
                className="h-[3px] w-[3px] rounded-full bg-white"
              />
            ))}
          </div>

          {/* Decorative Lines */}
          <div className="absolute bottom-20 left-10 h-[250px] w-px bg-black/20" />
          <div className="absolute bottom-32 left-24 h-[180px] w-px bg-black/20" />

          <div className="absolute bottom-40 left-10 h-px w-[180px] rotate-[35deg] bg-black/20" />

          {/* Main Image */}
          <div className="relative z-20">
            <div className="relative h-[92vh] w-auto">
              <Image
                src={HImg}
                alt="Profile"
                fill
                priority
                className="object-contain saturate-[1.15] hue-rotate-[8deg] contrast-[1.05] drop-shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>

          {/* Foreground Texture */}
          <div className="absolute bottom-8 right-10 h-24 w-[500px] rounded-full bg-black/10 blur-2xl" />
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="group">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111827] text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
        {icon}
      </div>

      <h3 className="font-semibold text-[#111827]">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-black/55">
        {text}
      </p>
    </div>
  );
}