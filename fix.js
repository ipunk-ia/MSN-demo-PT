const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');
const lines = content.split('\n');
lines.splice(267, 5,
'                {Array.from({ length: 3 }).map((_, i) => (',
'                  <div key={i} className="flex">',
'                    <img alt="ACME Corp Logo" className="flex-shrink-0 w-[160px] h-[80px] object-contain mx-10 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300" src="https://picsum.photos/seed/ACME/160/80"/>',
'                    <img alt="TechNova Logo" className="flex-shrink-0 w-[160px] h-[80px] object-contain mx-10 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300" src="https://picsum.photos/seed/TechNova/160/80"/>',
'                    <img alt="Global Industries Logo" className="flex-shrink-0 w-[160px] h-[80px] object-contain mx-10 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300" src="https://picsum.photos/seed/Global/160/80"/>',
'                  </div>',
'                ))}'
);
fs.writeFileSync('app/page.tsx', lines.join('\n'));
