import auctionImg from "../assets/projects/auction.png";
import recallVisionImg from "../assets/projects/recallvision-dashboard.webp";
import portfolioImg from "../assets/projects/portfolio.png";

export const featuredProject = {
  id: 1,
  title: "Auction Centrall",
  subtitle: "Real-Time MERN Application",
  image: auctionImg,
  featured: true,
  description:
    "A full-stack online auction platform that enables users to create auctions, place real-time bids and securely manage listings. The application uses Socket.IO for live bidding, JWT authentication for secure access, Cloudinary for image uploads, and MongoDB for persistent data storage.",
  features: [
    "JWT Authentication",
    "Role-Based Access Control",
    "Real-Time Bidding with Socket.IO",
    "Cloudinary Image Uploads",
    "Admin Dashboard",
    "Auction Management",
    "Responsive UI",
  ],
  technologies: [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Socket.IO",
    "JWT",
    "Cloudinary",
    "Redux Toolkit",
    "React Query",
  ],
  github: null,
  live: "https://auction-centrall.netlify.app/",
};

export const projects = [
  {
    id: 2,
    title: "RecallVision",
    subtitle: "AI-Powered Image Storage & Smart Search",
    image: recallVisionImg,
    imageAlt: "RecallVision dashboard showing image library, albums and AI processing overview",
    description:
      "A full-stack image management platform that lets users upload, organize and discover photos. Integrated a Python AI service for image embeddings, automatic caption generation and object detection.",
    responsibilities: [
      "Image Upload & Cloud Storage",
      "Image Embeddings with OpenCLIP",
      "Automatic Image Captioning with BLIP",
      "Object Detection using YOLO11n",
      "REST API Development",
      "Python FastAPI Integration",
    ],
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Cloudinary",
      "Python",
      "FastAPI",
      "OpenCLIP",
      "BLIP",
      "YOLO11n",
    ],
    github: "https://github.com/TanmayVKamtekar/RecallVision",
    live: null,
  },
  {
    id: 3,
    title: "Developer Portfolio",
    subtitle: "Personal Project",
    image: portfolioImg,
    description:
      "A modern developer portfolio built with React, Tailwind CSS and Framer Motion to showcase projects, skills and professional experience through a responsive and interactive interface.",
    responsibilities: [
      "Responsive Design",
      "Reusable Components",
      "Modern UI/UX",
      "Framer Motion Animations",
      "SEO Optimization",
      "Vercel Deployment",
    ],
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
    github: "https://github.com/TanmayVKamtekar/Initinal-Portfolio",
    live: "https://my-portfolio-tvk-one.vercel.app/",
  },
  {
    id: 4,
    title: "Printed Sports Balls",
    subtitle: "Client Contribution • Internship",
    image: null,
    description:
      "Contributed to a live client website during my internship at V-Arts Services Pvt. Ltd., working on WordPress customization, Elementor layouts, Fancy Product Designer integration, debugging, UI enhancements and responsive improvements.",
    responsibilities: [
      "Customized WordPress pages",
      "Elementor Development",
      "Fancy Product Designer",
      "Responsive UI Improvements",
      "Custom CSS",
      "Debugging & Enhancements",
      "Client Requirement Implementation",
    ],
    technologies: ["WordPress", "Elementor", "JavaScript", "CSS", "Git"],
    github: null,
    live: "https://printedsportsballs.co.uk",
  },
  
];
