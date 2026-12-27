import LogoLoop from "../library/LogoLoop";
import AnimatedContent from "../library/AnimatedContent";
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiStyledcomponents,
  SiVite,
  SiJavascript,
  SiTypescript,
  SiReactrouter,
  SiFirebase,
  SiFigma,
} from "react-icons/si";
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaNpm,
} from "react-icons/fa";
import {
  FiCode,
  FiTerminal,
  FiTool,
  FiServer,
  FiDatabase,
  FiGlobe,
} from "react-icons/fi";
import { MdAutoAwesome } from "react-icons/md";

/* ---------- Logo strip (unchanged) ---------- */
const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
  { node: <SiRedux />, title: "Redux", href: "https://redux.js.org" },
  {
    node: <SiStyledcomponents />,
    title: "Styled Components",
    href: "https://styled-components.com",
  },
  { node: <SiVite />, title: "Vite", href: "https://vitejs.dev" },
];

/* ---------- Chip colours (full class names so Tailwind can see them) ---------- */
const TONES = {
  cyan: { chip: "border-cyan-400/30 bg-cyan-400/10", icon: "text-cyan-300" },
  yellow: {
    chip: "border-yellow-400/30 bg-yellow-400/10",
    icon: "text-yellow-300",
  },
  purple: {
    chip: "border-purple-400/30 bg-purple-400/10",
    icon: "text-purple-400",
  },
  violet: {
    chip: "border-violet-400/30 bg-violet-400/10",
    icon: "text-violet-300",
  },
  orange: {
    chip: "border-orange-500/30 bg-orange-500/10",
    icon: "text-orange-500",
  },
  blue: { chip: "border-blue-400/30 bg-blue-400/10", icon: "text-blue-400" },
  teal: { chip: "border-teal-400/30 bg-teal-400/10", icon: "text-teal-300" },
  pink: { chip: "border-pink-400/30 bg-pink-400/10", icon: "text-pink-400" },
  red: { chip: "border-red-400/30 bg-red-400/10", icon: "text-red-400" },
  slate: { chip: "border-white/15 bg-white/5", icon: "text-slate-100" },
  ghost: { chip: "border-white/10 bg-white/5", icon: "" },
};

/* ---------- Content ---------- */
const groups = [
  {
    title: "Frameworks & Libraries",
    icon: FiCode,
    wrap: "lg:col-span-2 border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 via-[#0c1117] to-[#0c1117]",
    iconBox: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
    skills: [
      { label: "React.js", icon: SiReact, tone: "cyan" },
      { label: "React Router", icon: SiReactrouter, tone: "red" },
      { label: "Redux Toolkit (RTK Query)", icon: SiRedux, tone: "purple" },
      { label: "Tailwind CSS", icon: SiTailwindcss, tone: "teal" },
      { label: "Bootstrap", icon: FaBootstrap, tone: "violet" },
      { label: "Styled Components", icon: SiStyledcomponents, tone: "pink" },
    ],
  },
  {
    title: "Backend & Data (Integration)",
    icon: FiServer,
    wrap: "lg:col-span-2 border-white/10 bg-[#0c1117]",
    iconBox: "border-white/10 bg-white/5 text-slate-300",
    skills: [
      { label: "REST APIs", icon: FiGlobe, tone: "cyan" },
      { label: "Firebase (Firestore)", icon: SiFirebase, tone: "orange" },
      { label: "Baserow", icon: FiDatabase, tone: "blue" },
      { label: "Xano", icon: FiServer, tone: "violet" },
    ],
  },
  {
    title: "Languages",
    icon: FiTerminal,
    wrap: "border-white/10 bg-[#0c1117]",
    iconBox: "border-white/10 bg-white/5 text-slate-300",
    skills: [
      { label: "JavaScript (ES6+)", icon: SiJavascript, tone: "yellow" },
      { label: "TypeScript", icon: SiTypescript, tone: "blue" },
      { label: "HTML5", icon: FaHtml5, tone: "orange" },
      { label: "CSS3", icon: FaCss3Alt, tone: "blue" },
    ],
  },
  {
    title: "Tools",
    icon: FiTool,
    wrap: "border-white/10 bg-[#0c1117]",
    iconBox: "border-white/10 bg-white/5 text-slate-300",
    skills: [
      { label: "Git", icon: FaGitAlt, tone: "red" },
      { label: "GitHub", icon: FaGithub, tone: "slate" },
      { label: "Vite", icon: SiVite, tone: "violet" },
      { label: "npm / yarn", icon: FaNpm, tone: "red" },
      { label: "Figma (design-to-code)", icon: SiFigma, tone: "pink" },
    ],
  },
  {
    title: "Practices",
    icon: MdAutoAwesome,
    wrap: "md:col-span-2 border-amber-400/20 bg-gradient-to-br from-amber-400/10 via-[#0c1117] to-[#0c1117]",
    iconBox: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    skills: [
      {
        label: "Responsive Design",
        dot: "bg-cyan-300 shadow-[0_0_8px_#67e8f9]",
      },
      {
        label: "State Management",
        dot: "bg-purple-400 shadow-[0_0_8px_#c084fc]",
      },
      {
        label: "Reusable Components",
        dot: "bg-rose-400 shadow-[0_0_8px_#fb7185]",
      },
      {
        label: "API Integration",
        dot: "bg-yellow-300 shadow-[0_0_8px_#fde68a]",
      },
    ],
  },
];

/* ---------- Small components ---------- */
function Chip({ skill }) {
  const Icon = skill.icon;
  const tone = TONES[skill.tone ?? "ghost"];

  return (
    <li
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm text-slate-100 ${tone.chip}`}
    >
      {skill.dot && (
        <span className={`h-2 w-2 shrink-0 rounded-full ${skill.dot}`} />
      )}
      {Icon && <Icon className={`shrink-0 text-base ${tone.icon}`} />}
      {skill.label}
    </li>
  );
}

function SkillCard({ group }) {
  const Icon = group.icon;

  return (
    <div className={`rounded-xl border p-5 sm:p-6 ${group.wrap}`}>
      <div className="mb-4 flex items-center gap-3">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-lg border text-xl ${group.iconBox}`}
        >
          <Icon />
        </span>
        <h3 className="text-lg font-medium">{group.title}</h3>
      </div>

      <ul className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <Chip key={skill.label} skill={skill} />
        ))}
      </ul>
    </div>
  );
}

/* ---------- Section ---------- */
function Skills() {
  return (
    <section
      id="skills"
      className="lg:px-30 md:px-20 px-6 mt-10 md:mt-35 w-full text-white"
    >
      <h2 className="text-5xl mb-2">Skills</h2>
      <p className="mb-8 text-gray-400">
        My technical toolkit &amp; core competencies.
      </p>

      <AnimatedContent
        distance={100}
        direction="vertical"
        reverse={false}
        duration={0.7}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.1}
        delay={1}
      >
        <div className="grid grid-cols-1 gap-4 mb-9 md:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <SkillCard key={group.title} group={group} />
          ))}
        </div>

        <div
          style={{ height: "200px", position: "relative", overflow: "hidden" }}
        >
          <LogoLoop
            logos={techLogos}
            speed={40}
            direction="left"
            logoHeight={50}
            gap={80}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="#060010"
            ariaLabel="Technologies I use"
          />
        </div>
      </AnimatedContent>
    </section>
  );
}

export default Skills;