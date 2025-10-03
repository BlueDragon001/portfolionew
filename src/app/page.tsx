// import Hero from './Hero/Hero';
 import Skill from './Skill/Skill';
//import Cube from './AboutMe/Cube';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <div className="z-10 w-full h-full items-center justify-between font-mono text-sm" >
        {/* <Cube width={100} height={100} depth={50} rotateX={0} rotateY={0} rotateZ={0} /> */}
        <Skill />
      </div>
    </main>
  );
}
