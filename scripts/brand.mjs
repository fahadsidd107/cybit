import sharp from 'sharp'
import {readFile,writeFile} from 'node:fs/promises'
const svg=await readFile('app/icon.svg','utf8')
const mark=svg.slice(svg.indexOf('<path'),svg.indexOf('</svg>'))
const svgFor=(width,height,content)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'" width="'+width+'" height="'+height+'">'+content+'</svg>'
for(const [variant,color] of [['light','#14131C'],['dark','#FAFAFA']])await writeFile('public/brand/'+variant+'.svg',svgFor(211,56,mark+'<text x="66" y="41" font-family="Arial,sans-serif" font-weight="bold" font-size="35" letter-spacing="5" fill="'+color+'">CYBIT</text>'))
await writeFile('public/brand/mono.svg',svg.replaceAll(/#[A-F0-9]{6}/g,'currentColor'))
await sharp(Buffer.from(svgFor(180,180,'<rect width="180" height="180" fill="#050507"/><g transform="translate(6 6) scale(3)">'+mark+'</g>'))).png().toFile('app/apple-icon.png')
await sharp(Buffer.from(svgFor(1200,630,'<rect width="1200" height="630" fill="#050507"/><g transform="translate(86 100) scale(3)">'+mark+'</g><g font-family="Arial,sans-serif" fill="white" font-weight="bold"><text x="280" y="220" font-size="106" letter-spacing="12">CYBIT</text><text x="92" y="414" font-size="69">Engineering what comes <tspan fill="#FF7A18">next.</tspan></text><text x="94" y="523" font-size="27" letter-spacing="6" fill="#C084FC">CREATE. REPAIR. EVOLVE.</text></g>'))).png().toFile('app/(public)/opengraph-image.png')
// The horizontal export adapts its wordmark to the surrounding color scheme.
await writeFile('public/brand/symbol.svg',svg)
const horizontal=await readFile('public/brand/light.svg','utf8')
await writeFile('public/brand/horizontal.svg',horizontal.replace('<text','<style>@media(prefers-color-scheme:dark){text{fill:#FAFAFA}}</style><text'))
const pulse=`<title>CYBIT</title><style>
@media(prefers-reduced-motion:no-preference){
path{stroke-dasharray:12 110;stroke-dashoffset:12;stroke-width:2;animation:charge .55s ease-out both}
path:last-child{animation-delay:.32s}
@keyframes charge{0%{stroke:#fff;stroke-dashoffset:12}100%{stroke:transparent;stroke-dashoffset:-100}}
}</style>`
await writeFile('public/brand/animated.svg',svg.replace('<path',pulse+'<path').replaceAll('<path ','<path pathLength="100" '))
