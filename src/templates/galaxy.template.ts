export const galaxyTemplate = (
  FullName: string,
  Description: string,
  Stars: number,
  Forks: number,
  Issues: number,
  selectedFields: string[]
) => {
  let selectedFieldsValues =
    '<g transform="translate(600, 380)" text-anchor="middle">';
  if (selectedFields.length > 0 && selectedFields.includes("stars")) {
    selectedFieldsValues += `
    
    <rect x="-320" y="0" width="100" height="40" fill="#3f3f46" rx="4"/>
    <rect x="-220" y="0" width="50" height="40" fill="#facc15" rx="4"/>
    <text x="-270" y="26" class="label">STARS</text>
    <text x="-195" y="26" class="value">${Stars}</text>`;
  }

  if (selectedFields.length > 0 && selectedFields.includes("forks")) {
    selectedFieldsValues += `
    <rect x="-150" y="0" width="100" height="40" fill="#3f3f46" rx="4"/>
    <rect x="-50" y="0" width="50" height="40" fill="#86efac" rx="4"/>
    <text x="-100" y="26" class="label">FORKS</text>
    <text x="-25" y="26" class="value">${Forks}</text>
    `;
  }

  if (selectedFields.length > 0 && selectedFields.includes("issues")) {
    selectedFieldsValues += `
    <rect x="20" y="0" width="100" height="40" fill="#3f3f46" rx="4"/>
    <rect x="120" y="0" width="50" height="40" fill="#60a5fa" rx="4"/>
    <text x="70" y="26" class="label">ISSUES</text>
    <text x="145" y="26" class="value">${Issues}</text>
    `;
  }

  selectedFieldsValues += "</g>";

  return `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bgGrad" cx="50%" cy="50%" r="80%">
      <stop offset="0%" stop-color="#0d1117"/>
      <stop offset="100%" stop-color="#1a1f29"/>
    </radialGradient>
    <pattern id="stars" width="60" height="60" patternUnits="userSpaceOnUse">
      <circle cx="10" cy="10" r="1.5" fill="#fff" opacity="0.4"/>
      <circle cx="30" cy="25" r="1" fill="#fff" opacity="0.2"/>
      <circle cx="45" cy="45" r="2" fill="#fff" opacity="0.3"/>
    </pattern>
    <style>
      .title { font: 64px 'Inter', sans-serif; fill: #ffffff; }
      .desc { font: 28px 'Inter', sans-serif; fill: #9ca3af; }
      .label { font: 16px 'Inter', sans-serif; fill: #fff; font-weight: 600; }
      .value { font: 16px 'Inter', sans-serif; fill: #111827; font-weight: 700; }
    </style>
  </defs>

  <rect width="100%" height="100%" fill="url(#bgGrad)" />
  <rect width="100%" height="100%" fill="url(#stars)" />

  <g transform="translate(600, 280)" text-anchor="middle">
    <text class="title" y="-10">${FullName}</text>
    <text class="desc" y="60">${Description}</text>
  </g>

  <!-- Badges Row -->
  ${selectedFields}
</svg>
`;
};
