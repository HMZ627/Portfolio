// Add your live project URLs here (keys match WEB1, WEB2, WEB3, etc.)
export const PROJECT_LINKS = {
  WEB1: 'https://your-project-1.com',
  WEB2: 'https://your-project-2.com',
  WEB3: 'https://your-project-3.com',
  // Add more as you add screenshots:
  // WEB4: 'https://your-project-4.com',
};

// Automatically imports all WEB*.png and WEB*.PNG files in src/assets/projects/
const screenshotModules = import.meta.glob(
  '../assets/projects/WEB*.{png,PNG,jpg,JPG,webp,WEBP}',
  { eager: true, import: 'default' }
);

function extractOrderNumber(path) {
  const match = path.match(/WEB(\d+)/i);
  return match ? parseInt(match[1], 10) : 9999;
}

function extractKey(fileName) {
  const match = fileName.match(/(WEB\d+)/i);
  return match ? match[1].toUpperCase() : fileName.toUpperCase();
}

function createPlaceholderProject(num, title, accent) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
      <defs>
        <linearGradient id="bg${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0B1221"/>
          <stop offset="100%" stop-color="${accent}"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#bg${num})"/>
      <rect x="70" y="60" width="1140" height="58" fill="rgba(255,255,255,0.08)"/>
      <circle cx="110" cy="89" r="9" fill="#FF5F56"/>
      <circle cx="140" cy="89" r="9" fill="#FFBD2E"/>
      <circle cx="170" cy="89" r="9" fill="#27C93F"/>
      <rect x="70" y="150" width="520" height="320" fill="rgba(255,255,255,0.07)"/>
      <rect x="625" y="150" width="585" height="145" fill="rgba(255,255,255,0.1)"/>
      <rect x="625" y="325" width="585" height="145" fill="rgba(255,255,255,0.06)"/>
      <rect x="70" y="505" width="1140" height="140" fill="rgba(255,255,255,0.05)"/>
      <text x="110" y="290" fill="#ffffff" font-family="sans-serif" font-size="48" font-weight="700">HMZ Project ${num}</text>
      <text x="110" y="350" fill="rgba(255,255,255,0.75)" font-family="sans-serif" font-size="26">${title}</text>
      <text x="110" y="405" fill="rgba(255,255,255,0.55)" font-family="sans-serif" font-size="20">Add src/assets/projects/WEB${num}.png to replace</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function getProjectScreenshots() {
  const entries = Object.entries(screenshotModules)
    .sort(([a], [b]) => extractOrderNumber(a) - extractOrderNumber(b))
    .map(([path, src], idx) => {
      const fileName = path.split('/').pop();
      const key = extractKey(fileName);
      return {
        id: fileName,
        key,
        label: `Project 0${extractOrderNumber(path) || idx + 1}`,
        fileName,
        src,
        url: PROJECT_LINKS[key] || '',
      };
    });

  if (entries.length > 0) {
    return entries;
  }

  return [
    {
      id: 'WEB1.png',
      key: 'WEB1',
      label: 'WEB1.png',
      fileName: 'WEB1.png',
      src: createPlaceholderProject(1, 'Full-Stack Web Platform', '#1E3A8A'),
      url: PROJECT_LINKS.WEB1 || '',
    },
    {
      id: 'WEB2.PNG',
      key: 'WEB2',
      label: 'WEB2.PNG',
      fileName: 'WEB2.PNG',
      src: createPlaceholderProject(2, 'Cross-Platform Mobile App', '#312E81'),
      url: PROJECT_LINKS.WEB2 || '',
    },
    {
      id: 'WEB3.PNG',
      key: 'WEB3',
      label: 'WEB3.PNG',
      fileName: 'WEB3.PNG',
      src: createPlaceholderProject(3, 'Enterprise Dashboard & API', '#0F766E'),
      url: PROJECT_LINKS.WEB3 || '',
    },
  ];
}
