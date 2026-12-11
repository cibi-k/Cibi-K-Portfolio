import React, { useState } from 'react';
import {
  SiArduino,
  SiBlogger,
  SiC,
  SiCodechef,
  SiCodeforces,
  SiCplusplus,
  SiFastapi,
  SiFlask,
  SiGeeksforgeeks,
  SiGit,
  SiGithub,
  SiHackerrank,
  SiHtml5,
  SiHuggingface,
  SiInfosys,
  SiJavascript,
  SiJsonwebtokens,
  SiLeetcode,
  SiLinux,
  SiMedium,
  SiMongodb,
  SiMysql,
  SiOpenapiinitiative,
  SiPostgresql,
  SiPython,
  SiReact,
  SiResearchgate,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiWhatsapp,
  SiX,
  SiYoutube,
} from 'react-icons/si';
import { FaAws, FaCss3Alt, FaDatabase, FaJava, FaLinkedin } from 'react-icons/fa6';
import { FileText, Globe, Mail, Phone } from 'lucide-react';

interface BrandLogoProps {
  name: string;
  className?: string;
}

interface InstitutionalCrestConfig {
  src: string;
  monogram: string;
  bg: string;
  fg: string;
}

const INSTITUTIONAL_LOGOS: Record<string, InstitutionalCrestConfig> = {
  kce: { src: '/images/logos/kce logo.png', monogram: 'KCE', bg: '#5856D6', fg: '#FFFFFF' },
  nptel: { src: '/images/logos/nptel.png', monogram: 'NPTEL', bg: '#14162B', fg: '#F59E0B' },
  iitb: { src: '/images/logos/iitb.png', monogram: 'IITB', bg: '#5856D6', fg: '#FFFFFF' },
  'nit-trichy': { src: '/images/logos/nit-trichy.png', monogram: 'NITT', bg: '#14162B', fg: '#F59E0B' },
  sih: { src: '/images/logos/sih.png', monogram: 'SIH', bg: '#F59E0B', fg: '#14162B' },
  thiranex: { src: '/images/logos/thiranex.png', monogram: 'THX', bg: '#5856D6', fg: '#FFFFFF' },
  codolio: { src: '/images/logos/codolio.png', monogram: 'COD', bg: '#14162B', fg: '#F59E0B' },
  techraga: { src: '/images/logos/techraga.png', monogram: 'TR26', bg: '#F59E0B', fg: '#14162B' },
  'quantum-x': { src: '/images/logos/quantum x logo.jpg', monogram: 'QX', bg: '#5856D6', fg: '#FFFFFF' },
  unstop: { src: '/images/logos/unstop.png', monogram: 'UN', bg: '#1C4980', fg: '#FFFFFF' },
  internshala: { src: '/images/logos/internshala.png', monogram: 'IS', bg: '#00A5EC', fg: '#FFFFFF' },
  bala: { src: '/images/logos/bala.png', monogram: 'BMH', bg: '#14162B', fg: '#F59E0B' },
};

const InstitutionalLogoImage: React.FC<{
  config: InstitutionalCrestConfig;
  label: string;
  className: string;
}> = ({ config, label, className }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <svg viewBox="0 0 36 36" className={className} role="img" aria-label={label}>
        <polygon points="18,2 33,9 33,24 18,34 3,24 3,9" fill={config.bg} />
        <text
          x="18"
          y="21"
          textAnchor="middle"
          fill={config.fg}
          fontSize={config.monogram.length > 3 ? '8' : '9.5'}
          fontWeight="800"
          fontFamily="monospace"
        >
          {config.monogram}
        </text>
      </svg>
    );
  }

  return (
    <img
      src={config.src}
      alt={label}
      onError={() => setFailed(true)}
      className={`${className} object-contain rounded`}
    />
  );
};

const CoreCSBadge: React.FC<{ code: string; className: string }> = ({ code, className }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <rect x="2" y="2" width="24" height="24" rx="6" fill="#5856D6" fillOpacity="0.16" stroke="#5856D6" strokeWidth="1.5" />
    <text
      x="14"
      y="17.5"
      textAnchor="middle"
      fill="currentColor"
      fontSize={code.length > 3 ? '6.8' : '8.2'}
      fontWeight="700"
      fontFamily="monospace"
    >
      {code}
    </text>
  </svg>
);

export const BrandLogo: React.FC<BrandLogoProps> = ({ name, className = 'w-4 h-4' }) => {
  const key = name.toLowerCase().trim();

  // Institutional & Event Logos
  if (key.includes('karpagam') || key === 'kce') {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS.kce} label="Karpagam College of Engineering" className={className} />;
  }
  if (key.includes('nptel')) {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS.nptel} label="NPTEL IIT" className={className} />;
  }
  if (key.includes('iit bombay') || key.includes('spoken tutorial') || key === 'iitb') {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS.iitb} label="IIT Bombay" className={className} />;
  }
  if (key.includes('nit trichy') || key === 'nit-trichy') {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS['nit-trichy']} label="NIT Trichy" className={className} />;
  }
  if (key.includes('smart india') || key === 'sih') {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS.sih} label="Smart India Hackathon" className={className} />;
  }
  if (key.includes('thiranex')) {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS.thiranex} label="Thiranex" className={className} />;
  }
  if (key.includes('codolio')) {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS.codolio} label="Codolio" className={className} />;
  }
  if (key.includes('techraga')) {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS.techraga} label="TECHRAGA '26" className={className} />;
  }
  if (key.includes('quantum')) {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS['quantum-x']} label="Quantum X Club" className={className} />;
  }
  if (key.includes('unstop')) {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS.unstop} label="Unstop" className={className} />;
  }
  if (key.includes('internshala')) {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS.internshala} label="Internshala" className={className} />;
  }
  if (key.includes('bala')) {
    return <InstitutionalLogoImage config={INSTITUTIONAL_LOGOS.bala} label="Bala Matriculation Higher Secondary School" className={className} />;
  }

  // Organizations & Platforms (react-icons)
  if (key.includes('google') || key.includes('gdg') || key.includes("hac'kp") || key.includes('hackp')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z" />
        <path fill="#FBBC05" d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.93.46 3.77 1.29 5.38l3.98-3.09Z" />
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z" />
      </svg>
    );
  }
  if (key.includes('geeksforgeeks') || key === 'gfg') {
    return <SiGeeksforgeeks className={className} style={{ color: '#2F8D46' }} aria-hidden="true" />;
  }
  if (key.includes('infosys')) {
    return <SiInfosys className={className} style={{ color: '#007CC3' }} aria-hidden="true" />;
  }
  if (key === 'github') return <SiGithub className={className} style={{ color: '#181717' }} aria-hidden="true" />;
  if (key.includes('aws') || key.includes('amazon')) {
    return <FaAws className={className} style={{ color: '#FF9900' }} aria-hidden="true" />;
  }
  if (key === 'linkedin') return <FaLinkedin className={className} style={{ color: '#0A66C2' }} aria-hidden="true" />;
  if (key === 'x' || key === 'twitter') return <SiX className={className} style={{ color: '#0F1419' }} aria-hidden="true" />;
  if (key === 'youtube') return <SiYoutube className={className} style={{ color: '#FF0000' }} aria-hidden="true" />;
  if (key === 'medium') return <SiMedium className={className} style={{ color: '#000000' }} aria-hidden="true" />;
  if (key.includes('blog')) return <SiBlogger className={className} style={{ color: '#FF5722' }} aria-hidden="true" />;
  if (key.includes('researchgate')) return <SiResearchgate className={className} style={{ color: '#00CCBB' }} aria-hidden="true" />;
  if (key.includes('whatsapp')) return <SiWhatsapp className={className} style={{ color: '#25D366' }} aria-hidden="true" />;
  if (key === 'leetcode') return <SiLeetcode className={className} style={{ color: '#FFA116' }} aria-hidden="true" />;
  if (key === 'codeforces') return <SiCodeforces className={className} style={{ color: '#1F8ACB' }} aria-hidden="true" />;
  if (key === 'codechef') return <SiCodechef className={className} style={{ color: '#8B5E3C' }} aria-hidden="true" />;
  if (key === 'hackerrank') return <SiHackerrank className={className} style={{ color: '#00EA64' }} aria-hidden="true" />;
  if (key.includes('naukri') || key.includes('code360')) return <CoreCSBadge code="C360" className={className} />;
  if (key.includes('atcoder')) return <CoreCSBadge code="AC" className={className} />;
  if (key.includes('interviewbit')) return <CoreCSBadge code="IB" className={className} />;
  if (key.includes('topmate')) return <CoreCSBadge code="TM" className={className} />;
  if (key.includes('excelerate')) return <CoreCSBadge code="EXL" className={className} />;
  if (key.includes('looker')) return <CoreCSBadge code="LKR" className={className} />;
  if (key === 'eda') return <CoreCSBadge code="EDA" className={className} />;
  if (key.includes('hugging')) return <SiHuggingface className={className} style={{ color: '#F59E0B' }} aria-hidden="true" />;
  if (key === 'vercel') return <SiVercel className={className} aria-hidden="true" />;

  // Tech Stack Items
  if (key.includes('react')) return <SiReact className={className} style={{ color: '#61DAFB' }} aria-hidden="true" />;
  if (key === 'typescript') return <SiTypescript className={className} style={{ color: '#3178C6' }} aria-hidden="true" />;
  if (key === 'javascript') return <SiJavascript className={className} style={{ color: '#EAB308' }} aria-hidden="true" />;
  if (key === 'python') return <SiPython className={className} style={{ color: '#3776AB' }} aria-hidden="true" />;
  if (key === 'c++') return <SiCplusplus className={className} style={{ color: '#00599C' }} aria-hidden="true" />;
  if (key === 'c') return <SiC className={className} style={{ color: '#5C6BC0' }} aria-hidden="true" />;
  if (key === 'java') return <FaJava className={className} style={{ color: '#E76F00' }} aria-hidden="true" />;
  if (key === 'html5' || key === 'html') return <SiHtml5 className={className} style={{ color: '#E34F26' }} aria-hidden="true" />;
  if (key === 'css3' || key === 'css') return <FaCss3Alt className={className} style={{ color: '#1572B6' }} aria-hidden="true" />;
  if (key.includes('tailwind')) return <SiTailwindcss className={className} style={{ color: '#06B6D4' }} aria-hidden="true" />;
  if (key === 'flask') return <SiFlask className={className} aria-hidden="true" />;
  if (key === 'fastapi') return <SiFastapi className={className} style={{ color: '#009688' }} aria-hidden="true" />;
  if (key.includes('rest')) return <SiOpenapiinitiative className={className} style={{ color: '#6BA539' }} aria-hidden="true" />;
  if (key.includes('socket')) return <SiSocketdotio className={className} aria-hidden="true" />;
  if (key.includes('jwt')) return <SiJsonwebtokens className={className} style={{ color: '#D63AFF' }} aria-hidden="true" />;
  if (key.includes('postgresql')) return <SiPostgresql className={className} style={{ color: '#336791' }} aria-hidden="true" />;
  if (key === 'mysql') return <SiMysql className={className} style={{ color: '#4479A1' }} aria-hidden="true" />;
  if (key === 'mongodb') return <SiMongodb className={className} style={{ color: '#47A248' }} aria-hidden="true" />;
  if (key === 'git') return <SiGit className={className} style={{ color: '#F05032' }} aria-hidden="true" />;
  if (key === 'linux') return <SiLinux className={className} style={{ color: '#F59E0B' }} aria-hidden="true" />;
  if (key.includes('arduino')) return <SiArduino className={className} style={{ color: '#00979D' }} aria-hidden="true" />;
  if (key === 'sql') return <FaDatabase className={className} style={{ color: '#5856D6' }} aria-hidden="true" />;

  // Core CS Badges
  if (key === 'dsa') return <CoreCSBadge code="DSA" className={className} />;
  if (key === 'oop') return <CoreCSBadge code="OOP" className={className} />;
  if (key === 'dbms') return <CoreCSBadge code="DBMS" className={className} />;
  if (key.includes('operating')) return <CoreCSBadge code="OS" className={className} />;
  if (key.includes('network')) return <CoreCSBadge code="NET" className={className} />;
  if (key === 'hsc') return <CoreCSBadge code="XII" className={className} />;
  if (key === 'sslc') return <CoreCSBadge code="X" className={className} />;

  // Utility Links
  if (key === 'email') return <Mail className={className} style={{ color: '#5856D6' }} aria-hidden="true" />;
  if (key === 'phone') return <Phone className={className} style={{ color: '#F59E0B' }} aria-hidden="true" />;
  if (key === 'resume') return <FileText className={className} style={{ color: '#F59E0B' }} aria-hidden="true" />;
  if (key === 'portfolio') return <Globe className={className} style={{ color: '#5856D6' }} aria-hidden="true" />;

  return <CoreCSBadge code={name.slice(0, 3).toUpperCase()} className={className} />;
};
