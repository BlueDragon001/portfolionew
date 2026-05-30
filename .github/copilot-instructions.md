# Copilot Instructions for Portfolio Website

## Project Overview
This is a **Next.js 15 portfolio website** with interactive 3D visualization components using **Framer Motion** and custom CSS-based 3D transforms. The architecture emphasizes reusable component-based design with heavy use of CSS modules for scoped styling.

## Architecture & Key Components

### Core Stack
- **Framework**: Next.js 15.5.4 with App Router (App directory structure)
- **Styling**: Tailwind CSS 4 + CSS Modules for component-scoped styles
- **Animations**: Framer Motion 12.23.24 for smooth transitions
- **3D Graphics**: Custom CSS 3D transforms (no Three.js in active sections)
- **Type Safety**: TypeScript 5 with strict mode enabled

### Major Components & Structure
- **`src/app/`**: Entry point for all page components
  - **`Hero/`**: Initial landing with animated binary stream and pixel-font text (currently commented in `page.tsx`)
    - `PixelFont.tsx`: Text-to-matrix conversion for pixelated displays
    - `CubeRotationContext.tsx`: Context provider for cube rotation state
    - `SkillCube.tsx`: Animated skill card component
  - **`AboutMe/`**: Full-page about section with 3D cube visualization
    - `Cube.tsx`: Reusable 3D cube component using CSS custom properties for transforms
    - `Cube.module.css`: CSS variable-based transforms for perspective and rotation
    - `mockData.ts`: Static skill/project data
  - **`SkillProject/`**: Currently active landing section (visible in `page.tsx`)
    - `ProjectCube.tsx`, `SkillProject.tsx`: Project showcase components
  - **`Skill/`**: Skill cards with animated progress bars and staggered reveals
  - **`components/Folder/`**: Realistic 3D folder interaction (reference implementation)

### Data Flow
```
page.tsx (Home)
├── SkillProject
│   ├── ProjectCube (component-local state)
│   └── SkillCube (% progress, index-based stagger)
├── AboutMe
│   ├── Cube (CSS transform props)
│   ├── Skill[] (hardcoded skills)
│   └── Project[] (hardcoded projects)
└── Hero (commented out, but shows animation patterns)
```

## Development Patterns & Conventions

### Component Structure
- **Client Components**: Always use `"use client"` directive at the top of interactive components
- **CSS Modules**: Use `.module.css` files for component-level styles, NOT inline Tailwind for complex layouts
  - Example: `AboutMe.module.css` uses 386 lines of scoped styles for the main layout
- **Props with Defaults**: Components accept optional props with sensible defaults
  - Example: `Cube.tsx` accepts width/height/depth/rotation as props with CSS custom property binding

### Animation Patterns
- **Staggered Reveals**: Use `index` prop with `setTimeout` to create sequential animations
  - Example: `SkillCube.tsx` uses `500 + (index * 700)ms` for reveal delays
- **Framer Motion**: Use `motion.div`, `whileHover`, `animate`, `transition` for declarative animations
  - Prefer `ease: [0.43, 0.13, 0.23, 0.96]` for smooth, natural feel (used in Folder.tsx)
- **3D Transforms**: Use CSS `perspective`, `transform-style: preserve-3d`, and `rotateY/rotateX`
  - Example: `Folder.tsx` implements realistic 3D book-opening with spring physics

### Styling Approach
1. **Global Styles**: `globals.css` uses `@import "tailwindcss"` with CSS custom properties for dark mode
2. **Component Styles**: Use `.module.css` with:
   - Gradient backgrounds for visual hierarchy
   - CSS custom properties for dynamic values (e.g., `--cube-width`, `--rotate-x`)
   - Flexbox/grid for layout, transforms for 3D effects
3. **Tailwind**: Use for utility classes only (spacing, display, borders), NOT for complex layouts

### React Patterns
- **Context Hooks**: `CubeRotationContext.tsx` shows proper context setup with error handling
  - Create context, define types, provide Provider, export custom hook
- **State Management**: Keep state local to components unless cross-component sharing is needed
- **Effects**: Use `useEffect` with proper cleanup (timers, intervals)
  - Example: `SkillCube.tsx` clears timeouts; `CubeRotationContext.tsx` clears intervals

## Build & Development Workflow

### Commands
```bash
npm run dev         # Start dev server with Turbopack (port 3000)
npm run build       # Production build with Turbopack
npm start          # Start production server
npm run lint       # Run ESLint (config: eslint.config.mjs)
```

### Key Config Files
- **`tsconfig.json`**: Strict mode enabled, path alias `@/*` → `./src/*`
- **`next.config.ts`**: Minimal config (placeholder for future options)
- **`postcss.config.mjs`**: Handles Tailwind CSS processing
- **`eslint.config.mjs`**: Extends Next.js recommended rules + TypeScript support

### Dev Server Notes
- Uses **Turbopack** for faster builds (Next.js 15 default)
- Hot reload works automatically on file changes
- CSS modules are scoped automatically (`.module.css` → `.module` import)

## Critical Workflows & Gotchas

### Adding a New Component
1. Create folder in `src/app/{ComponentName}/`
2. Export client component with `"use client"` if interactive
3. Create `ComponentName.module.css` for scoped styles (NOT inline Tailwind for complex layouts)
4. For 3D effects: use CSS custom properties and `transform-style: preserve-3d`
5. Stagger animations with `setTimeout` + `index` prop pattern

### Modifying Hero or SkillProject
- Both are currently **page-level** components (in `page.tsx`)
- Only one is visible at a time (Hero is commented out)
- Update `page.tsx` to swap which component renders
- Data for skills/projects is hardcoded in component files; extract to `mockData.ts` if needed

### Working with 3D Effects
- **CSS-based only** (no Three.js in active code, though mentioned in old About section)
- Use `perspective`, `transform-style: preserve-3d`, and `rotateX`/`rotateY`
- Combine with Framer Motion `animate` prop for motion: `animate={{ rotateY: isOpen ? -90 : 0 }}`
- Test in browser DevTools: Chrome → Elements → Inspect 3D transform

### Context Providers
- `CubeRotationContext` provides random rotation updates every 2 seconds
- Must wrap children in `<RotationProvider>` to use `useRotation()` hook
- Throws error if hook used outside provider (proper error boundary)

## Code Examples to Reference

### Staggered Animation Reveal (SkillCube.tsx)
```tsx
useEffect(() => {
  const revealDelay = 500 + (index * 700); // Stagger by index
  const timer = setTimeout(() => setShowContent(true), revealDelay);
  return () => clearTimeout(timer);
}, [index]);
```

### CSS Custom Properties for Dynamic Transform (Cube.tsx)
```tsx
const cubeStyle = {
  '--cube-width': `${width}vw`,
  '--rotate-x': `${rotateX}deg`,
} as React.CSSProperties;
// Then in CSS: transform: rotateX(var(--rotate-x));
```

### 3D Animation with Framer Motion (Folder.tsx)
```tsx
animate={{ rotateY: isOpen ? -90 : 0 }}
transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96], type: 'spring' }}
```

## Integration Points & Dependencies

### External Libraries
- **Framer Motion**: Use for page-level animations, transitions, and declarative motion
- **Tailwind CSS**: Utilities only; complex layouts use CSS Modules
- **Next.js Image**: Pre-imported in AboutMe.tsx (use `<Image>` for portfolio images)

### Future Additions
- 3D models could use Three.js (infrastructure ready in Hero/PixelCube.tsx mentions)
- Folder component in `/components/Folder/` is a reference for complex 3D interactions

## Project-Specific Notes
- **Portfolio Purpose**: Showcase developer skills and projects with interactive 3D visuals
- **Active Section**: `SkillProject` is the current landing page (visible in `page.tsx`)
- **Metadata**: Update `layout.tsx` title/description for SEO (currently placeholder)
- **Typography**: Using Geist font family (Google Fonts) from Next.js
