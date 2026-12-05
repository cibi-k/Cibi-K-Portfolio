import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { PDFParse } = require('pdf-parse');

const ROOT = process.cwd();
const CERTS_DIR = path.join(ROOT, 'public', 'images', 'certificates');
const OUTPUT_PATH = path.join(ROOT, 'src', 'data', 'extractedCertificates.json');

const IMAGE_METADATA_MAP = {
  'iit spoken tutroial c.jpeg': {
    title: 'C Programming Training — Spoken Tutorial, IIT Bombay',
    issuer: 'Spoken Tutorial — IIT Bombay',
    brandKey: 'iitb',
    domain: 'Full-Stack Web & Software Engineering',
    badge: '100 / 100 Score',
  },
  'iit spoken tutroial html.jpeg': {
    title: 'HTML Training — Spoken Tutorial, IIT Bombay',
    issuer: 'Spoken Tutorial — IIT Bombay',
    brandKey: 'iitb',
    domain: 'Full-Stack Web & Software Engineering',
    badge: '100 / 100 Score',
  },
  'nptel iot.jpeg': {
    title: 'Introduction to Internet of Things — NPTEL (IIT)',
    issuer: 'NPTEL (IIT)',
    brandKey: 'nptel',
    domain: 'Applied AI, Machine Learning & IoT',
    badge: 'Elite',
  },
  'nit img 3.jpg': {
    title: 'AI For ALL National Recognition — NIT Tiruchirappalli',
    issuer: 'NIT Tiruchirappalli',
    brandKey: 'nit-trichy',
    domain: 'Hackathons, Leadership & Community',
    badge: 'Top 55 / 650+',
  },
  'image001.png': {
    title: 'Virtual Internship 7.0 Completion — Infosys Springboard',
    issuer: 'Infosys Springboard',
    brandKey: 'infosys',
    domain: 'Full-Stack Web & Software Engineering',
    badge: 'Infosys Springboard',
  },
};

function classifyDomain(title, folder) {
  const text = `${title} ${folder}`.toLowerCase();
  if (
    text.includes('data structure') ||
    text.includes('algorithm') ||
    text.includes('dsa') ||
    text.includes('problem solving')
  ) {
    return 'Data Structures & Algorithms (DSA)';
  }
  if (
    text.includes('cyber') ||
    text.includes('security') ||
    text.includes('cloud') ||
    text.includes('network') ||
    text.includes('crypt')
  ) {
    return 'Cybersecurity & Cloud Foundations';
  }
  if (
    text.includes('ai') ||
    text.includes('machine learning') ||
    text.includes('deep learning') ||
    text.includes('nlp') ||
    text.includes('iot') ||
    text.includes('internet of things') ||
    text.includes('generative') ||
    text.includes('python') ||
    text.includes('data science')
  ) {
    return 'Applied AI, Machine Learning & IoT';
  }
  if (
    text.includes('hackathon') ||
    text.includes('ambassador') ||
    text.includes('gdg') ||
    text.includes('nit') ||
    text.includes('techraga') ||
    text.includes('community')
  ) {
    return 'Hackathons, Leadership & Community';
  }
  return 'Full-Stack Web & Software Engineering';
}

function extractCourseTitleFromPdfText(rawText, folder) {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter((l) => l && !/^--\s*\d+\s+of\s+\d+\s*--$/i.test(l));

  const joined = lines.join(' ');
  const isInfosys =
    joined.toLowerCase().includes('infosys') ||
    joined.toLowerCase().includes('springboard') ||
    joined.toLowerCase().includes('onwingspan') ||
    folder.toLowerCase().includes('infosys');

  // Pattern 0 (Infosys Springboard layout): "<Name>\n<Course Title>\nThe certificate is awarded to\nfor successfully completing"
  for (let i = 1; i < lines.length; i += 1) {
    if (
      /the\s+certificate\s+is\s+awarded\s+to/i.test(lines[i]) ||
      /for\s+successfully\s+completing$/i.test(lines[i])
    ) {
      const prev = lines[i - 1];
      if (
        prev &&
        !/^cibi\s*k$/i.test(prev) &&
        !/the\s+certificate\s+is\s+awarded\s+to/i.test(prev)
      ) {
        return isInfosys
          ? `Certificate of Completion — ${prev} (Infosys Springboard)`
          : prev;
      }
    }
  }

  // Pattern 1: "successfully completed/completing the course <Title>"
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (
      /successfully\s+complet(ed|ing)(\s+the)?(\s+course)?/i.test(line) ||
      /has\s+completed\s+the\s+course/i.test(line)
    ) {
      const inlineMatch = line.match(/course\s+(.+)$/i);
      if (inlineMatch && inlineMatch[1].length > 3) {
        const candidate = inlineMatch[1].replace(/^[:\-–\s]+/, '').trim();
        if (!/on\s+\w+\s+\d{1,2}/i.test(candidate)) {
          return isInfosys
            ? `Certificate of Completion — ${candidate} (Infosys Springboard)`
            : candidate;
        }
      }

      for (let j = i + 1; j < Math.min(i + 4, lines.length); j += 1) {
        const nextLine = lines[j];
        if (
          nextLine.length > 3 &&
          !/^(on|issued|date|verify|certificate|cibi|wingspan|infosys|to verify)/i.test(nextLine)
        ) {
          return isInfosys
            ? `Certificate of Completion — ${nextLine} (Infosys Springboard)`
            : nextLine;
        }
      }
    }
  }

  // Fallback: pick first meaningful title line
  const meaningful = lines.find(
    (l) =>
      l.length > 5 &&
      l.length < 90 &&
      !/certificate|completion|verify|http|cibi|infosys|springboard|congratulations|hereby|awarded/i.test(l)
  );

  const courseName = meaningful || 'Verified Technical Course';
  return isInfosys
    ? `Certificate of Completion — ${courseName} (Infosys Springboard)`
    : courseName;
}

function walkDir(dir, baseDir = dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let results = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walkDir(full, baseDir));
    } else if (entry.isFile() && /\.(pdf|png|jpe?g|webp)$/i.test(entry.name)) {
      results.push({
        fullPath: full,
        relativePath: path.relative(baseDir, full).replace(/\\/g, '/'),
        filename: entry.name,
      });
    }
  }
  return results;
}

async function main() {
  const files = walkDir(CERTS_DIR);
  const extracted = [];

  for (const file of files) {
    const lowerName = file.filename.toLowerCase();
    const publicUrl = `/images/certificates/${file.relativePath}`;
    const folder = path.dirname(file.relativePath) === '.' ? 'General' : path.dirname(file.relativePath);

    // Strictly skip AWS / Credly files if any exist
    if (lowerName.includes('aws') || lowerName.includes('credly')) {
      continue;
    }

    if (IMAGE_METADATA_MAP[lowerName]) {
      const meta = IMAGE_METADATA_MAP[lowerName];
      extracted.push({
        id: `cert-${file.relativePath.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`,
        title: meta.title,
        issuer: meta.issuer,
        brandKey: meta.brandKey,
        domain: meta.domain,
        badge: meta.badge,
        url: publicUrl,
        isPdf: false,
      });
      continue;
    }

    if (lowerName.endsWith('.pdf') && typeof PDFParse === 'function') {
      try {
        const buffer = fs.readFileSync(file.fullPath);
        const parser = new PDFParse({ data: buffer });
        const parsed = await parser.getText();
        await parser.destroy();
        const title = extractCourseTitleFromPdfText(parsed.text || '', folder);
        const issuer = folder.toLowerCase().includes('infosys') ? 'Infosys Springboard' : folder;
        const brandKey = folder.toLowerCase().includes('infosys') ? 'infosys' : 'certificate';

        if (title.toLowerCase().includes('aws') || title.toLowerCase().includes('credly')) {
          continue;
        }

        extracted.push({
          id: `cert-${file.relativePath.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`,
          title,
          issuer,
          brandKey,
          domain: classifyDomain(title, folder),
          badge: 'Verified PDF',
          url: publicUrl,
          isPdf: true,
        });
      } catch (err) {
        console.warn(`Failed to parse PDF ${file.relativePath}:`, err.message);
      }
      continue;
    }

    const cleanFallbackTitle = file.filename
      .replace(/\.[^.]+$/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    extracted.push({
      id: `cert-${file.relativePath.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`,
      title: cleanFallbackTitle,
      issuer: folder === 'General' ? 'Verified Credential' : folder,
      brandKey: folder.toLowerCase().includes('infosys') ? 'infosys' : 'certificate',
      domain: classifyDomain(cleanFallbackTitle, folder),
      badge: 'Verified Credential',
      url: publicUrl,
      isPdf: lowerName.endsWith('.pdf'),
    });
  }

  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(extracted, null, 2)}\n`, 'utf8');
  console.log(`Extracted ${extracted.length} certificate records -> ${OUTPUT_PATH}`);
}

main();
