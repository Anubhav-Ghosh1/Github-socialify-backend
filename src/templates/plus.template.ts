export const plusTemplate = (
  FullName: string,
  Description: string,
  Stars: number,
  Forks: number,
  Issues: number,
  selectedFields: string[]
) => {
  let selectedFieldsValues = '<g transform="translate(600, 380)">';

  if (selectedFields.length > 0 && selectedFields.includes("stars")) {
    selectedFieldsValues += `
     <rect x="-320" y="0" width="100" height="40" fill="#3f3f46" rx="4"/>
    <rect x="-220" y="0" width="50" height="40" fill="#facc15" rx="4"/>
    <text x="-270" y="26" class="label">STARS</text>
    <text x="-195" y="26" class="value">${Stars}</text>
    `;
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
    <pattern id="plus" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M18 0 v40 M0 18 h40" stroke="#e5e7eb" stroke-width="1" opacity="0.3"/>
    </pattern>
    <style>
      .title { font: 64px 'Inter', sans-serif; fill: #111827; }
      .desc { font: 28px 'Inter', sans-serif; fill: #4b5563; }
      .label { font: 16px 'Inter', sans-serif; fill: #fff; }
      .value { font: 16px 'Inter', sans-serif; fill: #111827; font-weight: 700; }
    </style>
  </defs>

  <rect width="100%" height="100%" fill="#ffffff" />
  <rect width="100%" height="100%" fill="url(#plus)" />

  <g transform="translate(600, 270)" text-anchor="middle">
    <text class="title" y="0">${FullName}</text>
    <text class="desc" y="60">${Description}</text>
  </g>

  <!-- Badge Row -->
  ${selectedFieldsValues}
</svg>`;
};
