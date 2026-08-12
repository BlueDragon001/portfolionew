import { resume } from "react-dom/server";

const userdata = {
  name: "HIMANSHU",
  titles:["GAME DEVELOPER", "TECHNICAL ARTIST", "GAMEPLAY DEV","SHADER DEV", "GRAPHICS DEV"],
  projects: [
    {
      title: 'Action Buffer System',
      description:
        "A Soulslike-style input and combat framework designed to make chained attacks, dodges, and blocks feel responsive even when player input arrives slightly ahead of or behind the current animation window. The core is a generic RingBuffer<T> — a fixed-capacity circular queue that drops the oldest entry once full, buffering recent inputs without unbounded memory growth. This feeds into an InputHandler/ActionHandler pipeline built on Unity's new Input System (1.19.0), consumed by a CombatModule and CombatStateMachine driving states like Attacking, Jumping, Blocking, Dodging, Hitting, and Dying. The project also includes a lightweight AI stack (PerceptionModule, MemoryModule, AIMovementModule, BasicEnemy), testing the buffering system against both player- and AI-driven combat. Cinemachine 3.1.3 and Burst 1.8.28 round out the package manifest.",
      technologies: ['Unity', 'C#', 'Bledner'],
      media: ['/bin/Assets/MediaAssets/combat.mp4'],
      link: 'https://github.com/HBuildsio/ActionBufferSystem',
    },
    {
      title: 'Astral Adventure',
      description:"Astral Adventure is a 3D action-adventure game built around a unique **spirit transformation mechanic**, combining exploration, environmental puzzles, tactical magic combat, and enemy AI. I developed the core gameplay systems, including player movement, spell casting, spirit-state mechanics, puzzle interactions, enemy FSMs, and custom FABRIK inverse kinematics.",
      technologies: ['C#', 'HLSL', 'Shader Graph', 'Unity'],
      media: ["/bin/Assets/MediaAssets/GP1.mp4", "/bin/Assets/MediaAssets/GP2.mp4", "/bin/Assets/MediaAssets/GP3.mp4"],
      link: 'https://github.com/HBuildsio/astral-adventure',
    },
    {
      title: 'Fracture System',
      description:
        'A destructible-mesh system built on NVIDIA Blast for Voronoi-cell mesh fracturing. The core original component is ChunkGraphManager.cs, which treats each fractured chunk as a node in a runtime graph and, whenever a rigidbody\'s physical connections break, re-runs a graph search that flood-fills outward from static anchor nodes to determine which chunks remain structurally connected to something fixed in the world. Chunks unreachable from any anchor are unfrozen and allowed to fall under physics — a connectivity/reachability solver conceptually similar to structural-integrity systems in destruction engines like Teardown. The project also includes a custom post-processing stack (Bloom, FXAA, film grain, motion-vector shaders) and histogram/waveform/vectorscope compute shaders for monitoring.',
      technologies: ['Unity', 'C#', 'HLSL', 'C++'],
      media: ['/bin/Assets/MediaAssets/destruct.mp4'],
      link: 'https://github.com/HBuildsio/Fracture-System',
    },
    {
      title: 'Raymarching & Jump Flooding',
      description:
        'A GPU-native volumetric rendering project. RayMarching.compute implements signed-distance-field raymarching with a Mandelbox fractal SDF estimator, rendering geometry with no traditional mesh — every pixel computed by marching a ray through a distance field. The same compute file also implements a JFA3D kernel, a 3D Jump Flooding Algorithm running across RWTexture3D volumes in 8×8×8 thread groups, propagating the nearest seed voxel outward in logarithmic passes to build a fast approximate distance field. Combining an analytic SDF raymarcher with an image-space Jump Flooding approach demonstrates two distinct techniques for solving volumetric/distance-field problems on the GPU.',
      technologies: ['HLSL', 'C#', 'Unity'],
      media: ["/bin/Assets/MediaAssets/RM1.mp4", "/bin/Assets/MediaAssets/RM2.mp4"],
      link: 'https://github.com/HBuildsio/Raymarch',
    },
    {
      title: 'Infinite Terrain Generator',
      description:
        'A from-scratch procedural terrain pipeline with no third-party terrain assets. Noise.cs generates layered Perlin noise heightmaps, MeshGenerator.cs converts heightmaps into mesh geometry, TextureGenerator.cs handles heightmap-based texturing, and MapGenerator.cs ties generation parameters together with a custom editor extension for in-editor tuning. EndlessTerrain.cs implements chunk-based infinite terrain streaming, loading and unloading terrain around the viewer based on distance — the same category of problem as open-world streaming systems in commercial engines',
      technologies: ['C#', 'Unity'],
      media: ['/bin/Assets/MediaAssets/infinite.mp4'],
      link: 'https://github.com/HBuildsio/Unity_Procedural_TerrainGenerator',
    },
  ],
  skills: [
    { skill: 'Unity', percent: 93 },
    { skill: 'Unreal Engine', percent: 78 },
    { skill: 'Blender', percent: 82 },
    { skill: 'After Effects', percent: 79 },
    { skill: 'Photoshop', percent: 97 },
    { skill: 'OpenGL', percent: 83 },
    { skill: 'C#', percent: 94 },
    { skill: 'C++', percent: 88 },
    { skill: 'GLSL/HLSL', percent: 91 },
    { skill: 'Rust', percent: 77 },
    { skill: 'TypeScript', percent: 72 },
    { skill: 'Python', percent: 91 },
  ],
  testimonials: [
    {
      id: 1,
      name: 'Alex Chen',
      role: 'Product Manager',
      avatar: '👨‍💼',
      text: 'Exceptional work on the 3D visualization components. The attention to detail is impressive.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Jordan Smith',
      role: 'Design Lead',
      avatar: '👩‍🎨',
      text: 'Creative portfolio design with smooth animations. Truly stands out from the crowd.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Morgan Davis',
      role: 'Tech Architect',
      avatar: '👨‍💻',
      text: 'Well-structured codebase with great performance. A pleasure to collaborate with.',
      rating: 5,
    },
    {
      id: 4,
      name: 'Casey Rivera',
      role: 'UX Engineer',
      avatar: '👩‍💻',
      text: 'Outstanding UI/UX implementation. The interactions feel natural and polished.',
      rating: 5,
    },
  ],
  socialLinks: [
    { platform: 'GitHub', url: 'https://github.com/HBuildsio' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/himanshuky22' },
    { platform: 'TikTok', url: 'https://www.tiktok.com/@himanshuky22' },
    { platform: 'Instagram', url: 'https://www.instagram.com/himanshuky22' },
    { platform: 'Facebook', url: 'https://www.facebook.com/himanshuky22' },
  ],
  aboutMe: ["user@himu:~$ initialize_about_me_module --mode=verbose",
  "> Hi, I'm Himanshu Yadav, a game developer based in Nepal.",
  "> I spend a lot of time making things I probably don't need to make.",
  "> Most of my work lives in Unity, C++, and C#, usually somewhere between gameplay systems, shaders, tools, and visual experiments. I like figuring things out slowly breaking systems apart, rebuilding them, seeing what happens when ideas get pushed a little further than they need to be.",
  "> Outside of development, I read philosophy, astrophysics, and fiction. That curiosity leaks into everything I build. Even on technical work, I'm usually thinking about atmosphere, emotion, or why something feels interesting.",
  "> I like making games, but I think I just like exploring ideas through them.",
  "user@himu:~$ █"],
  resume: "/bin/Assets/Docs/resume.pdf",
};

export default userdata;
