import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { PDFParse } = require('pdf-parse');

const ROOT = process.cwd();
const CERTS_DIR = path.join(ROOT, 'public', 'images', 'certificates');
const LINKEDIN_DIR = path.join(ROOT, 'scripts', 'linkedin-export');
const CODECHEF_DIRS = [
  path.join(ROOT, 'scripts', 'codechef cert'),
  path.join(ROOT, 'scripts', 'codechef-cert'),
];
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

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(html) {
  return decodeHtmlEntities(String(html || '').replace(/<[^>]+>/g, ' '));
}

function isAwsOrCredly(text) {
  const lower = String(text || '').toLowerCase();
  return (
    lower.includes('aws') ||
    lower.includes('amazon web services') ||
    lower.includes('credly')
  );
}

function inferBrandKey(issuer, title = '') {
  const text = `${issuer} ${title}`.toLowerCase();
  if (text.includes('codechef')) return 'codechef';
  if (text.includes('infosys')) return 'infosys';
  if (text.includes('nptel')) return 'nptel';
  if (text.includes('iit bombay') || text.includes('spoken tutorial')) return 'iitb';
  if (text.includes('nit')) return 'nit-trichy';
  if (text.includes('google') || text.includes('gdg')) return 'google';
  if (text.includes('unstop')) return 'unstop';
  if (text.includes('hackerrank')) return 'hackerrank';
  if (text.includes('leetcode')) return 'leetcode';
  if (text.includes('geeksforgeeks')) return 'geeksforgeeks';
  if (text.includes('internshala')) return 'internshala';
  if (text.includes('mongodb')) return 'mongodb';
  if (text.includes('python')) return 'python';
  if (text.includes('java')) return 'java';
  return 'certificate';
}

function classifyDomain(title, issuer = '', skills = '') {
  const text = `${title} ${issuer} ${skills}`.toLowerCase();
  if (
    text.includes('looker') ||
    text.includes('excelerate') ||
    text.includes('tableau') ||
    text.includes('power bi') ||
    text.includes('visualization') ||
    text.includes('analytics') ||
    text.includes('dashboard') ||
    text.includes('eda')
  ) {
    return 'Data Visualization & Analytics';
  }
  if (
    text.includes('data structure') ||
    text.includes('algorithm') ||
    text.includes('dsa') ||
    text.includes('problem solving') ||
    text.includes('competitive programming') ||
    text.includes('c++') ||
    text.includes('recursion') ||
    text.includes('dynamic programming') ||
    text.includes('greedy') ||
    text.includes('graph') ||
    text.includes('tree') ||
    text.includes('time complexity') ||
    text.includes('linked list') ||
    text.includes('sorting') ||
    text.includes('binary search') ||
    text.includes('practice c') ||
    text.includes('practice java') ||
    text.includes('practice python') ||
    text.includes('learn c') ||
    text.includes('learn java') ||
    text.includes('learn python') ||
    text.includes('learn c++')
  ) {
    return 'Data Structures & Algorithms (DSA)';
  }
  if (
    text.includes('cyber') ||
    text.includes('security') ||
    text.includes('cloud') ||
    text.includes('network') ||
    text.includes('crypt') ||
    text.includes('ethical hacking')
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
    text.includes('llm') ||
    text.includes('gemini') ||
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
    text.includes('community') ||
    text.includes('unstop') ||
    text.includes('participation') ||
    text.includes('finalist') ||
    text.includes('eclipse') ||
    text.includes('olympiad')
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

  const meaningful = lines.find(
    (l) =>
      l.length > 5 &&
      l.length < 90 &&
      !/certificate|completion|verify|http|cibi|infosys|springboard|congratulations|hereby|awarded/i.test(
        l
      )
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

function unwrapLinkedInUrl(rawHref) {
  if (!rawHref) return undefined;
  const decodedHref = decodeHtmlEntities(rawHref);
  try {
    const parsed = new URL(decodedHref);
    if (parsed.hostname.includes('linkedin.com') && parsed.pathname.includes('/safety/go')) {
      const target = parsed.searchParams.get('url');
      if (target) return target;
    }
    return decodedHref;
  } catch {
    return decodedHref;
  }
}

function parseLinkedInHtmlFile(filePath) {
  const html = fs.readFileSync(filePath, 'utf8');
  const results = [];

  // Strategy: locate each "Show credential" or "Issued " block and inspect surrounding DOM chunk
  // LinkedIn SDUI renders each cert item inside a container with alt="... logo", <p>Title</p>, <p>Issuer</p>, <p>Issued ...</p>
  const itemRegex = /<div[^>]*componentkey="[^"]+"[^>]*>[\s\S]*?(?=<div[^>]*componentkey="|<\/ul>|$)/gi;
  const blocks = html.match(itemRegex) || [];

  for (const block of blocks) {
    if (!/Issued\s+[A-Za-z]+\s+\d{4}/i.test(block) && !/Show credential/i.test(block)) {
      continue;
    }
    // Extract all <p ...>...</p> text nodes in order
    const pMatches = [...block.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) => stripTags(m[1]))
      .filter(Boolean);

    if (pMatches.length < 2) continue;

    // Find the title & issuer
    let title = pMatches[0];
    let issuer = pMatches[1];

    // Prefer aria-label="Show credential for <Title>" if present
    const ariaMatch = block.match(/aria-label="Show credential for ([^"]+)"/i);
    if (ariaMatch) {
      title = decodeHtmlEntities(ariaMatch[1]);
    }

    // Extract Issued date
    const issuedLine = pMatches.find((p) => /^Issued\s+/i.test(p)) || '';
    const issued = issuedLine.replace(/^Issued\s+/i, '').trim();

    // Extract Credential ID
    const credIdLine = pMatches.find((p) => /^Credential ID\s+/i.test(p)) || '';
    const credentialId = credIdLine.replace(/^Credential ID\s+/i, '').trim();

    // Extract Skills
    const skillsLine = pMatches.find((p) => /^Skills:\s*/i.test(p)) || '';
    const skills = skillsLine
      .replace(/^Skills:\s*/i, '')
      .split(/·|,/)
      .map((s) => s.trim())
      .filter(Boolean);

    // Extract alt="<Issuer> logo" as fallback issuer
    if (!issuer || /^Issued\s+/i.test(issuer)) {
      const altMatch = block.match(/alt="([^"]+?)\s+logo"/i);
      if (altMatch) issuer = decodeHtmlEntities(altMatch[1]);
    }

    // Extract credential link
    const hrefMatch = block.match(/href="([^"]+)"[^>]*aria-label="Show credential/i) ||
      block.match(/aria-label="Show credential[^"]*"[^>]*href="([^"]+)"/i) ||
      block.match(/href="(https:\/\/www\.linkedin\.com\/safety\/go\/[^"]+)"/i);
    const credentialUrl = hrefMatch ? unwrapLinkedInUrl(hrefMatch[1]) : undefined;

    if (!title || isAwsOrCredly(`${title} ${issuer} ${credentialUrl || ''}`)) continue;

    results.push({
      id: `li-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 42)}`,
      title,
      issuer: issuer || 'LinkedIn Verified Credential',
      brandKey: inferBrandKey(issuer, title),
      domain: classifyDomain(title, issuer, skills.join(' ')),
      badge: issued || 'LinkedIn Verified',
      issued: issued || undefined,
      credentialId: credentialId || undefined,
      credentialUrl,
      skills,
      source: 'linkedin-html',
      isPdf: false,
    });
  }

  return results;
}

function parseCodeChefHtmlFile(filePath) {
  const html = fs.readFileSync(filePath, 'utf8');
  const results = [];

  // CodeChef saved HTML structure: <article> containing <span class="round">, <strong>, <i>, and preview link
  const blocks = html.split(/<article\b[^>]*>/i).slice(1);
  for (const block of blocks) {
    const courseMatch = block.match(/<span\s+class="round"[^>]*>([\s\S]*?)<\/span>/i);
    const strongMatch = block.match(/<strong[^>]*>([\s\S]*?)<\/strong>/i);
    const dateMatch = block.match(/<i>([\s\S]*?)<\/i>/i);
    const previewMatch =
      block.match(/href="(https:\/\/www\.codechef\.com\/certificates\/(?:preview|public)\/[^"]+)"/i) ||
      block.match(/data-share-uri="(https:\/\/www\.codechef\.com\/certificates\/(?:preview|public)\/[^"]+)"/i);

    let title = courseMatch ? stripTags(courseMatch[1]) : strongMatch ? stripTags(strongMatch[1]) : '';
    title = title
      .replace(/^Certificate for completing all the lessons and practice projects in\s+/i, '')
      .replace(/^Certificate for completing\s+/i, '')
      .replace(/\bPublic\b$/i, '')
      .trim();

    if (!title || isAwsOrCredly(title)) continue;

    const issued = dateMatch ? stripTags(dateMatch[1]) : '';
    const credentialUrl = previewMatch ? decodeHtmlEntities(previewMatch[1]) : undefined;
    const idMatch = credentialUrl ? credentialUrl.match(/\/([a-z0-9]+)$/i) : null;
    const credentialId = idMatch ? idMatch[1] : undefined;

    results.push({
      id: `cc-${(credentialId || title).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}`,
      title: `${title} — CodeChef`,
      issuer: 'CodeChef',
      brandKey: 'codechef',
      domain: classifyDomain(title, 'CodeChef'),
      badge: issued || 'CodeChef Certificate',
      issued: issued || undefined,
      credentialId,
      credentialUrl,
      source: 'codechef-html',
      isPdf: false,
    });
  }

  return results;
}

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseCertJsonOrCsv(filePath, defaultIssuer) {
  const ext = path.extname(filePath).toLowerCase();
  const results = [];

  if (ext === '.json') {
    try {
      const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const arr = Array.isArray(raw) ? raw : raw.certificates || raw.items || [];
      for (const item of arr) {
        const title = String(item.title || item.name || '').trim();
        const issuer = String(item.issuer || item.authority || defaultIssuer).trim();
        if (!title || isAwsOrCredly(`${title} ${issuer}`)) continue;
        results.push({
          id: `ext-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}`,
          title,
          issuer,
          brandKey: inferBrandKey(issuer, title),
          domain: classifyDomain(title, issuer, (item.skills || []).join(' ')),
          badge: item.issued || item.date || 'Verified Credential',
          issued: item.issued || item.date || undefined,
          credentialId: item.credentialId || undefined,
          credentialUrl: item.credentialUrl || item.url || undefined,
          skills: Array.isArray(item.skills) ? item.skills : undefined,
          source: 'json-export',
          isPdf: false,
        });
      }
    } catch {
      // ignore invalid json
    }
    return results;
  }

  if (ext === '.csv') {
    const raw = fs.readFileSync(filePath, 'utf8').trim();
    const lines = raw.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return results;
    const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
    for (const line of lines.slice(1)) {
      const vals = parseCsvLine(line);
      const row = {};
      headers.forEach((h, idx) => {
        row[h] = vals[idx] ?? '';
      });
      const title = (row.name || row.title || '').trim();
      const issuer = (row.authority || row.issuer || defaultIssuer).trim();
      if (!title || isAwsOrCredly(`${title} ${issuer}`)) continue;
      results.push({
        id: `csv-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}`,
        title,
        issuer,
        brandKey: inferBrandKey(issuer, title),
        domain: classifyDomain(title, issuer),
        badge: row['started on'] || row.date || 'Verified Credential',
        issued: row['started on'] || row.date || undefined,
        credentialId: row['license number'] || undefined,
        credentialUrl: row.url || undefined,
        source: 'csv-export',
        isPdf: false,
      });
    }
  }

  return results;
}

async function main() {
  const extracted = [];

  // 1. Scan local PDFs & images in public/images/certificates/**
  const files = walkDir(CERTS_DIR);
  for (const file of files) {
    const lowerName = file.filename.toLowerCase();
    const publicUrl = `/images/certificates/${file.relativePath}`;
    const folder =
      path.dirname(file.relativePath) === '.' ? 'General' : path.dirname(file.relativePath);

    if (isAwsOrCredly(lowerName)) continue;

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
        source: 'local-image',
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

        if (isAwsOrCredly(title)) continue;

        extracted.push({
          id: `cert-${file.relativePath.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`,
          title,
          issuer,
          brandKey,
          domain: classifyDomain(title, issuer),
          badge: 'Verified PDF',
          url: publicUrl,
          source: 'local-pdf',
          isPdf: true,
        });
      } catch (err) {
        console.warn(`Failed to parse PDF ${file.relativePath}:`, err.message);
      }
      continue;
    }
  }

  // 2. Scan scripts/linkedin-export/ (HTML, JSON, CSV)
  if (fs.existsSync(LINKEDIN_DIR)) {
    for (const entry of fs.readdirSync(LINKEDIN_DIR, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const fullPath = path.join(LINKEDIN_DIR, entry.name);
      const lower = entry.name.toLowerCase();
      if (lower.includes('certificate') && lower.endsWith('.html')) {
        extracted.push(...parseLinkedInHtmlFile(fullPath));
      } else if (lower.endsWith('.json')) {
        extracted.push(...parseCertJsonOrCsv(fullPath, 'LinkedIn Verified'));
      } else if (lower.endsWith('.csv') && !lower.includes('profile')) {
        extracted.push(...parseCertJsonOrCsv(fullPath, 'LinkedIn Verified'));
      }
    }
  }

  // 3. Scan scripts/codechef cert/ and scripts/codechef-cert/ (.html, .json, .csv)
  for (const dir of CODECHEF_DIRS) {
    if (!fs.existsSync(dir)) continue;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const fullPath = path.join(dir, entry.name);
      const lower = entry.name.toLowerCase();
      if (lower.endsWith('.html')) {
        extracted.push(...parseCodeChefHtmlFile(fullPath));
      } else if (lower.endsWith('.json') || lower.endsWith('.csv')) {
        extracted.push(...parseCertJsonOrCsv(fullPath, 'CodeChef'));
      }
    }
  }

  // 4. Deduplicate cleanly by normalized title + issuer
  const seen = new Set();
  const deduped = [];
  for (const item of extracted) {
    if (isAwsOrCredly(`${item.title} ${item.issuer} ${item.credentialUrl || ''}`)) continue;
    const normKey = `${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '')}::${item.issuer
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')}`;
    if (seen.has(normKey)) continue;
    seen.add(normKey);
    deduped.push(item);
  }

  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(deduped, null, 2)}\n`, 'utf8');
  console.log(`Extracted ${deduped.length} total certificate records -> ${OUTPUT_PATH}`);
}

main();
