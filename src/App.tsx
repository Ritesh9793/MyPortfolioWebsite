import {
  Float,
  MeshDistortMaterial,
  PointMaterial,
  Points,
  Sphere,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as random from "maath/random";
import { FormEvent, useEffect, useRef, useState } from "react";
import { BsMicrosoft, BsThreeDots } from "react-icons/bs";
import { DiJava } from "react-icons/di";
import { FaCode } from "react-icons/fa";
import { FcScatterPlot } from "react-icons/fc";
import {
  FiCloud,
  FiCode,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMenu,
  FiPhone,
  FiServer,
  FiSmartphone,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { RiClaudeFill } from "react-icons/ri";
import {
  SiAmazonwebservices,
  SiAnaconda,
  SiAngular,
  SiCodechef,
  SiCodeforces,
  SiCplusplus,
  SiCss3,
  SiDocker,
  SiEclipseide,
  SiFirebase,
  SiGeeksforgeeks,
  SiGit,
  SiGooglecloud,
  SiGooglecolab,
  SiGooglegemini,
  SiHackerearth,
  SiHackerrank,
  SiHtml5,
  SiInstagram,
  SiIntellijidea,
  SiJavascript,
  SiKubernetes,
  SiLeetcode,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOpenai,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TiSocialGithubCircular } from "react-icons/ti";
import { VscVscode } from "react-icons/vsc";
import { BufferAttribute, Mesh } from "three";

// 4D Morphing Shape Component
function MorphingShape() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      // 4D effect - scaling through time to simulate 4th dimension cross-section
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <dodecahedronGeometry args={[2, 0]} />
      <meshStandardMaterial
        color="#22c55e"
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

// Animated Sphere Component
function AnimatedSphere({
  position,
  color,
  speed,
  distort,
}: {
  position: [number, number, number];
  color: string;
  speed: number;
  distort: number;
}) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
      meshRef.current.position.x =
        position[0] + Math.cos(state.clock.elapsedTime * speed * 0.5) * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} args={[0.8, 64, 64]} position={position}>
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={distort}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
}

// Floating Particles
function ParticleField() {
  const ref = useRef<any>(null);
  const [sphere] = useState(() => {
    const positions = random.inSphere(new Float32Array(1500), {
      radius: 8,
    }) as Float32Array;
    return positions;
  });

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 15;
      ref.current.rotation.y -= delta / 20;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#22c55e"
          size={0.03}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
        />
      </Points>
    </group>
  );
}

// Animated Torus
function AnimatedTorus({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[1, 0.3, 16, 50]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.6}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

// Animated Icosahedron with distortion
function AnimatedIcosahedron({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.4;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.2;

      // Vertex distortion for 4D effect
      const geometry = meshRef.current.geometry;
      const positionAttribute = geometry.getAttribute(
        "position",
      ) as BufferAttribute;
      const vertex = positionAttribute.array as Float32Array;

      for (let i = 0; i < vertex.length; i += 3) {
        const offset = Math.sin(state.clock.elapsedTime + i) * 0.02;
        vertex[i] += offset * 0.1;
        vertex[i + 1] += offset * 0.1;
      }
      positionAttribute.needsUpdate = true;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[0.7, 1]} />
        <MeshDistortMaterial
          color={color}
          wireframe
          transparent
          opacity={0.5}
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

// 4D Background Scene
function Scene4D() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#22c55e" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#16a34a" />
      <pointLight position={[0, 10, -10]} intensity={0.5} color="#86efac" />

      <MorphingShape />

      <AnimatedSphere
        position={[-3, 1, -2]}
        color="#22c55e"
        speed={1.2}
        distort={0.4}
      />
      <AnimatedSphere
        position={[3, -1, -1]}
        color="#16a34a"
        speed={0.8}
        distort={0.3}
      />
      <AnimatedSphere
        position={[0, 2, -3]}
        color="#86efac"
        speed={1}
        distort={0.5}
      />

      <AnimatedTorus position={[-4, 0, -4]} color="#22c55e" />
      <AnimatedTorus position={[4, 1, -3]} color="#16a34a" />

      <AnimatedIcosahedron position={[-2, -2, -2]} color="#22c55e" />
      <AnimatedIcosahedron position={[2, 2, -2]} color="#86efac" />

      <ParticleField />
    </>
  );
}
// Whatsapp -> Hire Me
const whatsappMessage = encodeURIComponent(
  "Hi Ritesh, I came across your portfolio and I'm interested in working with you.",
);

// Skill data organized by category
const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "Angular", icon: SiAngular, color: "FF0000" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
      { name: "Vue.js", icon: SiVuedotjs, color: "#4FC08D" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#1572B6" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "SpringBoot", icon: SiSpringboot, color: "AAFF00" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Java", icon: DiJava, color: "F89820" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "C++", icon: SiCplusplus, color: "#000000" },
      // { name: 'GraphQL', icon: SiGraphql, color: '#E10098' },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "00758F" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      // { name: 'Redis', icon: SiRedis, color: '#DC382D' },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
      { name: "GCP", icon: SiGooglecloud, color: "#4285F4" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
      { name: "Git", icon: SiGit, color: "#F05032" },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
      { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
      { name: "NumPy", icon: SiNumpy, color: "#4D77CF" },
      { name: "Pandas", icon: SiPandas, color: "#000000" },
      { name: "Matplotlib", icon: FcScatterPlot, color: "#412991" },
    ],
  },
  {
    title: "Tools and IDEs",
    skills: [
      { name: "IntelliJIDEA", icon: SiIntellijidea, color: "#000000" },
      { name: "Eclipse", icon: SiEclipseide, color: "#271A56" },
      { name: "VSCode", icon: VscVscode, color: "#412991" },
      { name: "Postman", icon: SiPostman, color: "#EF5B25" },
      { name: "GitHub", icon: TiSocialGithubCircular, color: "#000000" },
      { name: "Collab", icon: SiGooglecolab, color: "#FF6F00" },
      { name: "Anaconda", icon: SiAnaconda, color: "#8BCA84" },
    ],
  },
  {
    title: "Agentic AI",
    skills: [
      { name: "ChatGPT", icon: SiOpenai, color: "#000000" },
      { name: "GEMINI", icon: SiGooglegemini, color: "#271A56" },
      { name: "ClaudeAI", icon: RiClaudeFill, color: "FF6F00" },
      { name: "Many Others", icon: BsThreeDots, color: "000000" },
    ],
  },
];

const services = [
  {
    icon: FiCode,
    title: "Web Development",
    description:
      "Building responsive, performant web applications with modern frameworks like React, Next.js, and Vue and legacy frameworks like SpringBoot.",
  },
  {
    icon: FiServer,
    title: "Backend Development",
    description:
      "Designing scalable APIs and microservices using Node.js and Java.",
  },
  {
    icon: FiCloud,
    title: "Cloud Solutions",
    description:
      "Deploying and managing applications on AWS, GCP, and Azure with containerization.",
  },
  {
    icon: FiSmartphone,
    title: "Mobile Development",
    description:
      "Creating cross-platform mobile apps with React Native and Java.",
  },
  {
    icon: FiLayers,
    title: "UI/UX Design",
    description:
      "Designing intuitive user interfaces with a focus on user experience and accessibility.",
  },
  {
    icon: FiUsers,
    title: "Technical Consulting",
    description:
      "Providing expert guidance on architecture, tech stack, and best practices.",
  },
];

const experiences = [
  {
    year: "Dec25 - Fab26",
    title: "Java Developer Intern",
    company: "Infosys SpringBoard",
    description: "Built and maintained multiple client web applications.",
  },
  {
    year: "Jun25 - Jul25",
    title: "Intern",
    company: "Indian Railways",
    description: "Developed responsive websites and interactive UI components.",
  },
];

interface Education {
  year: string;
  title: string;
  institution: string;
  cgpa?: string;
  percentage?: string;
  grade?: string;
}

const education: Education[] = [
  {
    year: "2022 - 2026",
    title: "Bachelor of Technology - CSIT",
    institution: "Chaudhary Charan Singh University",
    cgpa: "8.38 / 10",
    percentage: "79.61%",
    grade: "A",
  },
  {
    year: "2020 - 2021",
    title: "Intermediate (10+2)",
    institution: "Janta Janardan Inter College",
    percentage: "79.8%",
    grade: "A",
  },
  {
    year: "2018 - 2019",
    title: "Highschool (10)",
    institution: "Janta Janardan Inter College",
    percentage: "82.3%",
    grade: "A",
  },
];

const certifications = [
  "AWS Solutions Architect Professional",
  "Google Cloud Professional Developer",
  "Meta Frontend Developer Certificate",
];

// Achievements Data
const hackathons = [
  {
    title: "Google Code Jam 2023",
    position: "1st Place",
    description: "Global programming competition with 50,000+ participants",
    icon: "🏆",
  },
  {
    title: "Meta Hackathon 2023",
    position: "Winner",
    description:
      "Built an AI-powered accessibility tool for visually impaired users",
    icon: "🥇",
  },
  {
    title: "AWS GameDay Championship",
    position: "2nd Place",
    description: "Cloud architecture competition among 200+ teams",
    icon: "🥈",
  },
  {
    title: "Microsoft Imagine Cup",
    position: "Finalist",
    description: "Global student technology competition",
    icon: "🏅",
  },
];

const competitions = [
  {
    title: "ACM ICPC Regionals",
    year: "2022",
    achievement: "Gold Medal",
    description: "Ranked 5th among 500+ university teams",
  },
  {
    title: "Facebook Hacker Cup",
    year: "2023",
    achievement: "Round 3 Qualifier",
    description: "Top 2% globally out of 35,000 participants",
  },
  {
    title: "Google Hash Code",
    year: "2023",
    achievement: "World Finals",
    description: "Qualified for world finals in Dublin",
  },
  {
    title: "Topcoder Open",
    year: "2022",
    achievement: "Semi-Finalist",
    description: "Algorithm track semi-finalist",
  },
];

const codingPlatforms = [
  {
    name: "LeetCode",
    icon: SiLeetcode,
    color: "#FFA116",
    username: "Vere_Om",
    rating: "2450+",
    badge: "Guardian",
    solved: "350+",
    profileUrl: "https://leetcode.com/u/Vere_Om/",
    stats: { contests: 4, ranking: "Top 1%" },
  },
  {
    name: "Atcoder",
    icon: FaCode,
    color: "#00FFDA",
    username: "VereOm",
    rating: "2450+",
    badge: "Guardian",
    solved: "350+",
    profileUrl: "https://atcoder.jp/users/VereOm",
    stats: { contests: 4, ranking: "Top 1%" },
  },
  {
    name: "CSES",
    icon: FaCode,
    color: "#AD00FF",
    username: "VereOm",
    rating: "2450+",
    badge: "Guardian",
    solved: "350+",
    profileUrl: "https://cses.fi/user/292597",
    stats: { contests: 4, ranking: "Top 1%" },
  },
  {
    name: "CodeChef",
    icon: SiCodechef,
    color: "#5B4638",
    username: "vere_om",
    rating: "2100+",
    badge: "6★",
    solved: "800+",
    profileUrl: "https://www.codechef.com/users/vere_om",
    stats: { contests: 50, ranking: "Top 2%" },
  },
  {
    name: "Codeforces",
    icon: SiCodeforces,
    color: "#1F8ACB",
    username: "VereOm",
    rating: "1900+",
    badge: "Candidate Master",
    solved: "600+",
    profileUrl: "https://codeforces.com/profile/VereOm",
    stats: { contests: 70, ranking: "Top 5%" },
  },
  {
    name: "HackerRank",
    icon: SiHackerrank,
    color: "#00EA64",
    username: "alex_hr",
    rating: "2500+",
    badge: "6★ Gold",
    solved: "500+",
    profileUrl: "#",
    stats: { contests: 30, ranking: "Top 1%" },
  },
  {
    name: "HackerEarth",
    icon: SiHackerearth,
    color: "#323754",
    username: "alex_he",
    rating: "1800+",
    badge: "Expert",
    solved: "400+",
    profileUrl: "#",
    stats: { contests: 25, ranking: "Top 3%" },
  },
  {
    name: "GeeksforGeeks",
    icon: SiGeeksforgeeks,
    color: "#2F8D46",
    username: "alexchen",
    rating: "1750+",
    badge: "Expert",
    solved: "700+",
    profileUrl: "#",
    stats: { contests: 20, ranking: "Top 2%" },
  },
  {
    name: "Google Cloud",
    icon: SiGooglecloud,
    color: "#FFA116",
    username: "Ritesh Gupta",
    rating: "2450+",
    badge: "Guardian",
    solved: "350+",
    profileUrl:
      "https://www.skills.google/public_profiles/7b3c3e8f-6d4c-4ff1-ba40-d7c8e51c7565",
    stats: { contests: 4, ranking: "Top 1%" },
  },
  {
    name: "Microsoft Learn",
    icon: BsMicrosoft,
    color: "#00A4EF",
    username: "riteshgupta-4061",
    rating: "2450+",
    badge: "Guardian",
    solved: "350+",
    profileUrl: "https://learn.microsoft.com/en-us/users/riteshgupta-4061/",
    stats: { contests: 4, ranking: "Top 1%" },
  },
];

// =======================
// Projects Data
// =======================

interface Project {
  id: number;
  title: string;
  description: string;
  live: string;
  code: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Hospital Bed Availability Portal",
    description:
      "Real-time hospital bed tracking system with role-based access.",
    live: "https://your-live-link.com",
    code: "https://github.com/your-repo",
  },
  {
    id: 2,
    title: "MedConnect",
    description: "Doctor appointment and medical record management platform.",
    live: "https://your-live-link.com",
    code: "https://github.com/your-repo",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "Modern animated portfolio built with React & Three.js.",
    live: "https://your-live-link.com",
    code: "https://github.com/your-repo",
  },
  {
    id: 4,
    title: "AI Face Detection",
    description: "Azure AI-powered face detection and analytics system.",
    live: "https://your-live-link.com",
    code: "https://github.com/your-repo",
  },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitted(false);
    }, 3000);
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "My Work", id: "mywork" },
    { label: "Services", id: "services" },
    { label: "Achievements", id: "achievements" },
    { label: "Resume", id: "resume" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 transition-all duration-300
  ${
    isScrolled
      ? "bg-white/70 backdrop-blur-xl shadow-lg"
      : "bg-white/40 backdrop-blur-xl shadow-md"
  }
  rounded-2xl border border-white/30`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <a href="#home" className="text-2xl font-bold text-gradient">
              Portfolio
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="text-gray-700 hover:text-green-600 transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}

              <a
                href={`https://wa.me/919793584501?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full font-medium hover:shadow-lg hover:shadow-green-500/30 transition-all"
              >
                Hire Me
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-gray-700 hover:text-green-600 font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with 4D Animation */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* 4D Animated Background */}
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 6], fov: 75 }}>
            <Scene4D />
          </Canvas>
        </div>

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-white/30 z-5"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-700 text-sm font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                Available for freelance
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-gray-800">
                Hi, I'm <span className="text-gradient">Ritesh Gupta</span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Full Stack Developer crafting exceptional digital experiences
                with modern technologies and creative solutions.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="px-8 py-4 bg-linear-to-r from-green-500 to-green-600 text-white rounded-full font-semibold hover:shadow-xl hover:shadow-green-500/30 transition-all transform hover:scale-105"
                >
                  Get In Touch
                </a>
                <a
                  href="#resume"
                  className="px-8 py-4 bg-white border-2 border-green-500 text-green-600 rounded-full font-semibold hover:bg-green-50 transition-all flex items-center gap-2"
                >
                  <FiDownload /> Resume
                </a>
              </div>

              <div className="flex gap-4">
                {[
                  { icon: FiGithub, href: "https://www.github.com/Ritesh9793" },
                  {
                    icon: FiLinkedin,
                    href: "https://www.linkedin.com/in/rit3sh-6upta/",
                  },
                  { icon: SiLeetcode, href: "https://leetcode.com/u/Vere_Om/" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:shadow-green-500/20 transition-all text-gray-700 hover:text-green-600"
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div className="hidden lg:block"></div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "5+", label: "Projects" },
              { value: "1", label: "Client" },
              { value: "0", label: "Years" },
              { value: "15+", label: "Technologies" },
            ].map((stat, i) => (
              <div
                key={i}
                className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg"
              >
                <div className="text-3xl font-bold text-gradient">
                  {stat.value}
                </div>
                <div className="text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Passionate developer with expertise in building scalable
              applications
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  Who I Am
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  I'm a Full Stack Developer with internship experiences
                  building web applications that make a difference. I specialize
                  in SpringBoot, React, Node.js, and cloud technologies, with a
                  passion for creating elegant solutions to complex problems.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  When I'm not coding, you'll find me doing business with my
                  clients, upskilling, or exploring new technologies. I believe
                  in continuous learning and sharpen my skills.
                </p>
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-6 -right-6 bg-linear-to-r from-green-500 to-green-600 text-white p-3 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">Fresher</div>
                <div className="text-sm opacity-90">0 Years Experience</div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Quick Facts
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Location", value: "New Delhi, India" },
                  { label: "Email", value: "ritesh97935gupt@gmail.com" },
                  {
                    label: "Education",
                    value: "BTech - InformationTechnology",
                  },
                  { label: "Languages", value: "English, Hindi, Bhojpuri" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center py-3 border-b border-gray-100"
                  >
                    <span className="text-gray-500">{item.label}</span>
                    <span className="text-gray-800 font-medium">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* My Work Section */}
          {/* My Work Section */}
          <section id="mywork" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">
                  My <span className="text-green-500">Work</span>
                </h2>
                <p className="text-gray-500 max-w-2xl mx-auto">
                  Selected projects showcasing my technical expertise and
                  problem-solving skills
                </p>
              </div>
            </div>

            <div className="scroll-wrapper">
              <div className="scroll-track">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="min-w-[320px] transition-transform duration-500 ease-out transform-gpu hover:scale-[1.04] hover:z-10"
                  >
                    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
                      <div className="h-48 bg-gradient-to-br from-green-400 to-green-600"></div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          {project.title}
                        </h3>

                        <p className="text-gray-500 text-sm mb-4">
                          {project.description}
                        </p>

                        <div className="flex gap-3">
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition"
                          >
                            Live Demo
                          </a>

                          <a
                            href={project.code}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 border border-green-500 text-green-600 rounded-lg text-sm font-medium hover:bg-green-50 transition"
                          >
                            Code
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Duplicate for seamless infinite scroll */}
                {projects.map((project) => (
                  <div
                    key={`duplicate-${project.id}`}
                    className="min-w-[320px] transition-transform duration-500 ease-out transform-gpu hover:scale-[1.04] hover:z-10"
                  >
                    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
                      <div className="h-48 bg-gradient-to-br from-green-400 to-green-600"></div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          {project.title}
                        </h3>

                        <p className="text-gray-500 text-sm mb-4">
                          {project.description}
                        </p>

                        <div className="flex gap-3">
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition"
                          >
                            Live Demo
                          </a>

                          <a
                            href={project.code}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 border border-green-500 text-green-600 rounded-lg text-sm font-medium hover:bg-green-50 transition"
                          >
                            Code
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Skills by Category */}
          <div className="space-y-12">
            <h3 className="text-2xl font-bold text-gray-800 text-center">
              Technical Skills
            </h3>

            {skillCategories.map((category, catIndex) => (
              <div
                key={catIndex}
                className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-linear-to-b from-green-500 to-green-600 rounded-full"></div>
                  <h4 className="text-xl font-bold text-gray-800">
                    {category.title}
                  </h4>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="skill-cube bg-white p-4 rounded-xl border border-gray-200 shadow-md hover:border-green-400 cursor-pointer group"
                      style={{ perspective: "1000px" }}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <skill.icon
                          size={32}
                          style={{ color: skill.color }}
                          className="transition-transform group-hover:scale-110"
                        />
                        <span className="text-xs font-medium text-gray-600 text-center">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              My <span className="text-gradient">Services</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Comprehensive solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="group p-8 bg-gray-50 rounded-3xl hover:bg-white hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-green-100"
              >
                <div className="w-16 h-16 bg-linear-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-green-500/30">
                  <service.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              My <span className="text-gradient">Achievements</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Competitions, hackathons, and competitive programming milestones
            </p>
          </div>

          {/* Hackathons & Major Wins */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <span className="w-10 h-10 bg-linear-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white text-lg">
                🏆
              </span>
              Hackathons & Major Wins
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {hackathons.map((hack, i) => (
                <div
                  key={i}
                  className="group bg-white p-6 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl hover:border-green-200 transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="text-4xl mb-4">{hack.icon}</div>
                  <div className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full mb-3">
                    {hack.position}
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-2">
                    {hack.title}
                  </h4>
                  <p className="text-gray-500 text-sm">{hack.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Competitions */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <span className="w-10 h-10 bg-linear-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white text-lg">
                🎯
              </span>
              Competitions & Contests
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {competitions.map((comp, i) => (
                <div
                  key={i}
                  className="flex gap-4 bg-white p-6 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl hover:border-green-200 transition-all duration-300"
                >
                  <div className="shrink-0 w-16 h-16 bg-linear-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-green-600">
                      {comp.year.slice(-2)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-lg font-bold text-gray-800">
                        {comp.title}
                      </h4>
                      <span className="px-2 py-0.5 bg-green-500 text-white text-xs font-bold rounded-full">
                        {comp.achievement}
                      </span>
                    </div>
                    <p className="text-gray-500 text-sm">{comp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Competitive Programming Platforms */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <span className="w-10 h-10 bg-linear-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white text-lg">
                💻
              </span>
              Competitive Programming Profiles
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {codingPlatforms.map((platform, i) => (
                <a
                  key={i}
                  href={platform.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white p-6 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                  style={{ borderColor: "transparent" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = platform.color)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "transparent")
                  }
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ backgroundColor: `${platform.color}20` }}
                      >
                        <platform.icon
                          size={28}
                          style={{ color: platform.color }}
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">
                          {platform.name}
                        </h4>
                        <p className="text-gray-400 text-sm">
                          @{platform.username}
                        </p>
                      </div>
                    </div>
                    <div
                      className="px-3 py-1 rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: platform.color }}
                    >
                      {platform.badge}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center p-3 bg-gray-50 rounded-xl">
                      <div className="text-lg font-bold text-gray-800">
                        {platform.rating}
                      </div>
                      <div className="text-xs text-gray-500">Rating</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-xl">
                      <div className="text-lg font-bold text-gray-800">
                        {platform.solved}
                      </div>
                      <div className="text-xs text-gray-500">Solved</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-xl">
                      <div className="text-lg font-bold text-gray-800">
                        {platform.stats.contests}
                      </div>
                      <div className="text-xs text-gray-500">Contests</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-500">
                      Global Ranking
                    </span>
                    <span
                      className="text-sm font-bold"
                      style={{ color: platform.color }}
                    >
                      {platform.stats.ranking}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Achievement Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🏆", value: "0", label: "Hackathons Won" },
              { icon: "🎯", value: "4+", label: "Contests Participated" },
              { icon: "⭐", value: "350+", label: "Problems Solved" },
              { icon: "🌍", value: "Top 25%", label: "Global Ranking" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-gradient">
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              My <span className="text-gradient">Resume</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              A journey of continuous growth and learning
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Experience */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                Experience
              </h3>

              <div className="space-y-6">
                {experiences.map((exp, i) => (
                  <div
                    key={i}
                    className="relative pl-8 border-l-2 border-green-200 pb-6 last:pb-0"
                  >
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-green-500 rounded-full"></div>

                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                      <span className="text-sm text-green-600 font-semibold">
                        {exp.year}
                      </span>

                      <h4 className="text-lg font-bold text-gray-800 mt-1">
                        {exp.title}
                      </h4>

                      <p className="text-gray-500">{exp.company}</p>

                      <p className="text-gray-600 text-sm mt-2">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="space-y-12">
              {/* Education */}
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                  <span className="w-3 h-3 bg-green-600 rounded-full"></span>
                  Education
                </h3>

                <div className="space-y-6">
                  {education.map((edu, i) => (
                    <div
                      key={i}
                      className="relative pl-8 border-l-2 border-green-200 pb-6 last:pb-0"
                    >
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-green-600 rounded-full"></div>

                      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                        <span className="text-sm text-green-600 font-semibold">
                          {edu.year}
                        </span>

                        <h4 className="text-lg font-bold text-gray-800 mt-1">
                          {edu.title}
                        </h4>

                        <p className="text-gray-500 mb-4">{edu.institution}</p>

                        {/* Academic Details */}
                        <div className="flex flex-wrap gap-3 text-sm">
                          {edu.cgpa && (
                            <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full font-medium">
                              CGPA: {edu.cgpa}
                            </span>
                          )}

                          {edu.percentage && (
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">
                              Percentage: {edu.percentage}
                            </span>
                          )}

                          {edu.grade && (
                            <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full font-medium">
                              Grade: {edu.grade}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  Certifications
                </h3>

                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                  <ul className="space-y-3">
                    {certifications.map((cert, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-gray-700"
                      >
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Resume Download Button */}
              <a
                href="Resume link Goes here"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full font-semibold hover:shadow-xl hover:shadow-green-500/30 transition-all"
              >
                <FiDownload />
                Download Full Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 bg-linear-to-br from-gray-900 via-gray-800 to-gray-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Get In <span className="text-green-400">Touch</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Have a project in mind? Let's work together!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Contact Information
                </h3>

                <div className="space-y-6">
                  {[
                    {
                      icon: FiMail,
                      label: "Email",
                      value: "ritesh97935gupt@gmail.com",
                    },
                    {
                      icon: FiPhone,
                      label: "Phone",
                      value: "+91 - 9793584501",
                    },
                    {
                      icon: FiMapPin,
                      label: "Location",
                      value: "New Delhi, India",
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-linear-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                        <item.icon className="text-white" size={20} />
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">{item.label}</p>
                        <p className="text-white font-medium">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4">Follow Me</h3>
                <div className="flex gap-4">
                  {[
                    {
                      icon: FiGithub,
                      href: "https://www.github.com/Ritesh9793/",
                    },
                    {
                      icon: FiLinkedin,
                      href: "https://www.linkedin.com/Rit3sh-6upta/",
                    },
                    {
                      icon: SiInstagram,
                      href: "https://www.instagram.com/ritesh.r.gupt/",
                    },
                  ].map(({ icon: Icon, href }, i) => (
                    <a
                      key={i}
                      href={href}
                      className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-green-500 transition-colors"
                    >
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6">
                    <FiMail size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-400">
                    Thank you for reaching out. I'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="text-white font-medium mb-2 block">
                      Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-white font-medium mb-2 block">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-white font-medium mb-2 block">
                      Message
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      rows={5}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors resize-none"
                      placeholder="Thanks for your response..."
                      required
                    />
                  </div>
                  <a
                    href="mailto:ritesh97935gupt@gmail.com?subject=Portfolio Contact&body=Hi Ritesh,"
                    className="w-full py-4 bg-linear-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-green-500/30 transition-all flex items-center justify-center gap-2"
                  >
                    Send Message <FiExternalLink />
                  </a>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/50 backdrop-blur-2xl border border-white/30 rounded-2xl shadow-lg px-6 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Left Section */}
              <div className="flex flex-col md:flex-row items-center gap-2 text-gray-700 text-sm text-center md:text-left">
                <span>
                  © {new Date().getFullYear()}{" "}
                  <span className="text-gradient font-semibold">
                    Ritesh Gupta
                  </span>
                  . All rights reserved.
                </span>

                <span className="hidden md:inline">•</span>

                <a
                  href="https://www.arlmatrix.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold hover:text-green-600 transition-colors"
                >
                  {/* Small Logo */}
                  <img
                    src="/arl-logo.png"
                    alt="ARL Matrix"
                    className="w-5 h-5 object-contain"
                  />
                  Powered by ARL Matrix
                </a>
              </div>

              {/* Right Section (Social Icons) */}
              <div className="flex gap-4">
                {[
                  {
                    icon: FiGithub,
                    href: "https://www.github.com/Ritesh9793/",
                  },
                  {
                    icon: FiLinkedin,
                    href: "https://www.linkedin.com/Rit3sh-6upta/",
                  },
                  {
                    icon: SiInstagram,
                    href: "https://www.instagram.com/ritesh.r.gupt/",
                  },
                ].map(({ icon: Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-black/70 rounded-xl flex items-center justify-center text-white hover:bg-green-500 transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
