"use client";
import SkillCube from "./SkillCube";
const skills = [
  { skill: "Unity / C#", percent: 90 },
  { skill: "Blender", percent: 70 },
  { skill: "VFX / Shaders", percent: 85 },
];

export default function SkillsSection() {
  return (
    <div className="flex flex-row justify-between items-center w-full">
      <section className="py-16 bg-transparent">
        <div className="grid grid-cols-2 gap-4 items-center">
          {skills.map((s, idx) => (
            <SkillCube key={idx} {...s} index={idx} width={180} />
          ))}
        </div>
      </section>
      
    </div>
   
  );
}