// Original symbolic miniatures. Layered shapes share a night palette and a circular sky.
const gold = '#ffda87', ivory = '#fff2c7', dark = '#152243', teal = '#48bdad', mint = '#9bf0d8', coral = '#ff9473';
const path = (fill, d, stroke = 'none', width = 1.6) =>
  `<path fill="${fill}" d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const line = (color, d, width) => path('none', d, color, width);
const dot = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const spark = (x, y, r = 4) => path(ivory, `M${x} ${y-r}q1 ${r-1} ${r} ${r}q-${r-1} 1 -${r} ${r}q-1 -${r-1} -${r} -${r}q${r-1} -1 ${r} -${r}`);
const place = (x,y,k,svg) => `<g transform="translate(${x} ${y}) scale(${k})">${svg}</g>`;
const land = path('#387c91','M7 65Q22 44 51 60T94 62L81 77H20Z') +
  path('#235975','M11 68Q33 77 57 62T92 63Q79 94 49 94Q24 93 11 68') +
  path('#143452','M17 77Q37 63 63 74L82 79Q49 111 17 77');
const water = path('#276b95','M7 61Q21 55 43 61T93 60Q84 93 50 94Q16 93 7 61') +
  path('#174372','M12 70Q28 61 57 70T89 69Q76 94 50 94Q23 93 12 70') +
  line(mint,'M16 65q10 -3 21 0m10 10q10 3 26 0M31 82h10M69 65h12');
const tree = path(teal,'M0 0Q-15 -8 0 -32Q15 -7 0 0') + line(dark,'M0 4V-20m0 13 5 -6');
const peaks = path('#426399','M6 62 29 33 53 61 71 28 94 61 85 72H16Z') +
  path('#70acc5','M23 70 50 22 82 70Z') + path('#25437c','M50 22 82 70 45 69 56 48 48 50Z') +
  path(ivory,'M39 42 50 22 63 41 53 36 50 40 46 35Z');
const sun = dot(50,46,24,'#ffc76a22') + dot(50,46,18,'#ffc76a55') + dot(50,46,14,gold);
const moon = path(ivory,'M54 16A20 20 0 1 0 73 45A22 22 0 0 1 54 16');
const cloud = path('#98c4e5','M24 46a10 10 0 0 1 5 -19a13 13 0 0 1 24 -4a12 12 0 0 1 19 7a9 9 0 1 1 3 17Z') +
  path('#5379a6','M23 46q-5 -10 11 -10q9 -13 19 -3q18 -7 23 5l7 2q-2 8 -12 7Z');
const village = path('#db8e72','M16 60V45L35 38V58H43V27L57 22V48L72 37V51H85V70H16Z') +
  path(gold,'M16 60V45L25 48V60M43 57V27L51 30V58M66 61V43L72 37V63') +
  path('#ad6269','M26 65V51L40 46L57 52V42L65 45V61L78 55V70Z') +
  line(ivory,'M20 49v4M48 32v4M48 41v4M60 49v3M32 55v4M40 51v4M77 57v4',2.6);
const scroll = path(gold,'M29 21H72Q81 21 79 34H66L64 77H22Q31 67 29 21') +
  path(ivory,'M33 21H72Q64 22 68 75H30Q37 43 33 21') +
  path('#d39556','M19 64H59Q57 79 69 75Q64 80 28 79Q17 78 19 64') +
  line('#8e5649','M42 33H56M41 40H59M41 46H55M40 52H60') + dot(58,59,6,coral);
const gate = path('#d09269','M20 78V37L50 14 80 37V78Z') + path(gold,'M25 77V40L50 20 75 40V77Z') +
  path(dark,'M32 78V48Q32 38 50 28Q68 38 68 48V78Z') +
  path(teal,'M36 77V50Q36 40 50 33Q64 40 64 50V77Z') +
  path(mint,'M39 78V54Q39 45 50 38Q61 45 61 54V78Z') + line(ivory,'M21 44h11m36 0h11M20 70h12m36 0h12',3);
const coin = (x,y) => place(x,y,1,path('#d38b4d','M0 0v6q16 9 32 0v-6Z')+path(gold,'M0 0Q14 -10 32 0Q18 10 0 0')+line(ivory,'M5 0q11 -4 21 0'));
const drawings = {
  lock: line(ivory,'M32 46V34A18 18 0 0 1 68 34V45',7) +
    path(gold,'M24 39H76V73Q50 84 24 73Z') + path('#d89253','M24 67Q48 74 76 67V73Q50 84 24 73Z') +
    dot(50,52,6,dark)+path(dark,'M47 55H53L56 65H44Z')+spark(66,28,6),
  knot: line('#ca825c','M12 73Q32 62 41 45C50 14 82 48 58 58C24 74 25 32 51 40Q68 48 88 26',10)+
    line(gold,'M12 70Q32 59 41 42C50 11 82 45 58 55C24 71 25 29 51 37Q68 45 88 23',5)+
    line(ivory,'M20 61l4 6M27 56l5 5M71 33l4 6M79 28l4 5M37 34l3 6M59 51l3 6',2),
  quill: path(ivory,'M20 59H76L83 76H16Z')+line('#9b6948','M26 65H54M31 70H69')+
    path(teal,'M36 58Q37 21 74 15L70 30 59 38 70 34Q67 56 36 58Z')+
    path(mint,'M36 58Q37 21 74 15L50 36 43 53Z')+line(gold,'M30 65Q49 39 61 31',3),
  birds: sun+land+path(dark,'M12 33Q31 29 45 42Q58 24 83 23Q54 33 47 56Q41 41 12 33')+
    line(ivory,'M46 21Q52 20 56 24Q60 18 67 17M54 49Q64 46 69 51Q74 44 86 43M19 47Q26 48 31 53Q34 49 41 49',2.4),
  meal: path(ivory,'M14 50H86Q80 77 50 77T14 50')+
    path(gold,'M16 47Q14 32 33 30Q49 19 66 29Q81 30 84 47Z')+
    line('#d58954','M37 30L31 40M51 27L45 39M65 31L59 40',4)+
    path(teal,'M19 61H81Q75 73 59 74H41Q26 71 19 61')+line(mint,'M16 55H84M34 78H66',3),
  caravan: sun+path('#e4aa6b','M6 59Q26 43 52 58T94 56Q80 99 42 92Q17 88 6 59')+
    path('#a35555','M14 71Q35 80 55 69T91 65Q59 120 14 71')+
    path(gold,'M24 72 48 45 71 72Z')+path(dark,'M39 72 48 53 57 72Z')+
    line(ivory,'M48 45V31L61 36 49 39M48 45 16 69M48 45 80 69',2.4)+place(76,60,.8,tree),
  web: line(mint,'M50 10V90M10 50H90M22 22 78 78M22 78 78 22M50 17Q54 26 73 27Q74 41 83 50Q74 54 73 73Q59 74 50 83Q46 74 27 73Q26 59 17 50Q26 46 27 27Q41 26 50 17ZM50 30 64 36 70 50 64 64 50 70 36 64 30 50 36 36ZM50 40 60 50 50 60 40 50Z')+dot(36,64,3,gold)+spark(73,28,5),

  book: path(teal,'M13 40 48 47 85 38 88 69Q68 67 50 77Q33 68 12 70Z') +
    path(gold,'M17 36 50 46 83 35 84 65Q69 64 50 74Q34 65 16 66Z') +
    path(ivory,'M20 32Q37 32 50 42Q64 32 80 32V61Q63 61 50 70Q37 61 20 61Z') +
    line('#ba8549','M50 42V68M27 41Q36 41 44 46M27 47Q36 47 44 52M27 53Q36 53 42 57M56 46Q65 41 73 41M56 52Q66 47 73 47M56 58Q65 53 71 53') +
    path(coral,'M66 35V53L69 49 73 51V33Z') + spark(50,23,9),
  path: sun + land + path(gold,'M48 56Q74 60 50 67T65 91Q50 97 32 90Q19 75 43 68T48 56') + place(24,68,.9,tree)+place(74,74,1.12,tree),
  fork: peaks+land+path(gold,'M40 93Q55 68 19 59Q40 59 51 69Q62 59 84 57Q51 68 61 93Z')+line(ivory,'M52 53V34M51 37H37L33 41 37 44H52M52 42H65L69 46 65 49H52',3),
  lamp: dot(50,53,36,'#ffd86818') + dot(50,53,28,'#ffd86829') + line(gold,'M50 5V22M44 26q6 -20 12 0',2.7)+
    path(gold,'M44 24H56L72 40H28ZM31 43H69L64 69H36ZM34 71H66L71 78H29Z') +
    path('#cb6c49','M34 43H66L61 69H39Z')+path(ivory,'M44 43H56L54 68H46Z')+spark(50,55,13)+dot(50,82,3,gold),
  heart: path(coral,'M50 83C-23 36 30 6 50 35C71 5 120 37 50 83') +
    path('#c74d68','M50 83Q77 47 64 27C91 18 96 55 50 83')+line('#ffddb2','M24 42Q26 27 41 33',3)+spark(51,52,10),
  scale: line(gold,'M50 21V73M20 35Q35 35 50 29Q66 35 80 35M34 76H66',4)+dot(50,20,5,ivory)+dot(50,30,3,dark)+
    line(ivory,'M12 55 23 35 34 55M66 55 77 35 88 55')+path(gold,'M10 54H36Q23 78 10 54M64 54H90Q77 78 64 54M50 60 42 74H58Z'),
  peaks: dot(66,27,9,gold)+peaks+land+place(24,74,.7,tree)+place(32,76,.5,tree),
  moon: moon+spark(64,26,5)+land+place(28,75,1.1,tree)+place(38,77,.7,tree),
  garden: sun+land+place(27,62,1.1,tree)+place(38,67,1.5,tree)+place(76,67,1.3,tree)+place(64,65,.8,tree)+
    path('#68cdde','M50 56Q37 63 57 70T39 92L63 91Q82 77 61 69T50 56')+line(mint,'M52 73H60M39 84H49')+
    dot(24,73,3,coral)+dot(30,78,2,gold)+dot(75,74,3,gold),
  rain: land+cloud+line(mint,'M29 51l-4 8M43 52l-9 19M55 53l-3 7M70 52l-9 18M78 53l-3 6',3),
  storm: village+land+cloud+path(gold,'M47 38 32 60 49 57 39 80 67 49 49 52 59 38Z'),
  flame: path(coral,'M53 12Q76 29 66 46Q76 42 77 35C113 92 6 106 20 46Q32 63 37 34Q46 51 53 12')+
    path(gold,'M48 82Q23 72 36 53Q45 68 56 37Q76 66 60 78Z')+path(ivory,'M49 83Q40 76 54 60Q68 79 49 83')+dot(30,31,3,gold)+dot(72,24,2,coral),
  ship: dot(27,33,10,gold)+water+line(gold,'M53 17V65',3)+path(ivory,'M49 21Q27 29 23 54L49 51ZM57 29 79 51H57Z')+
    path('#cb7455','M14 55Q46 63 87 54L73 70H31Z')+line(gold,'M22 60Q47 67 80 59',3)+line(mint,'M19 68q12 8 31 2t29 2',3),
  village: moon+village+land+place(25,72,.7,tree),
  coins: coin(22,65)+coin(22,57)+coin(22,49)+coin(22,41)+coin(22,33)+dot(63,59,21,'#c68648')+dot(66,58,19,gold)+dot(66,58,15,'#ebac53')+spark(66,58,11)+spark(61,24,6),
  scroll, gate: gate+line(ivory,'M30 78H70M36 84H64',3),
  mosque: dot(51,38,24,'#f5cb7822')+path(ivory,'M17 72V33H24V59H30V49H70V59H76V33H83V72Z')+
    path(teal,'M14 33 20 21 27 33ZM73 33 79 21 86 33ZM30 49Q21 39 50 23Q80 39 70 49Z')+
    line(gold,'M50 17V25M17 40H24M76 40H83M30 49H70',3)+path(dark,'M43 72V62Q43 58 50 54Q57 58 57 62V72Z')+
    line('#34778c','M34 58V65M66 58V65',4)+line(gold,'M18 73H82',3),
  kaaba: land+path('#080f25','M18 32 55 19 82 31V70L55 80 18 71Z')+
    path('#242b45','M18 32 55 43V80L18 71Z')+
    line(gold,'M18 40 55 51 82 39M18 46 55 57 82 45',2.4)+path(gold,'M63 55 75 50V67L63 71Z')+line(ivory,'M19 72 55 82 83 71',2),
  dawn: sun+line(gold,'M50 12V20M27 22 33 28M74 22 68 28M13 43H22M78 43H87',2.6)+water+line(gold,'M33 61H67M38 66H61M45 71H56M47 77H54'),
  fort: path('#b57762','M18 71V29H23V35H28V29H34V35H39V29H43V44H57V29H62V35H67V29H72V35H77V29H82V71Z')+
    path(gold,'M18 41H35V73H18ZM57 41H74V73H57ZM34 45H57V51H34Z')+line(dark,'M26 47V53M65 47V53',4)+
    path(dark,'M39 74V61Q40 55 48 53Q55 55 56 61V74Z')+land,
  seed: land + path(teal,'M50 58Q23 61 17 30Q50 31 50 58')+path(mint,'M50 50Q47 16 82 17Q75 45 50 50')+
    line('#388373','M50 66Q47 47 70 26M50 60Q41 46 28 39',2)+line(gold,'M50 60V69M50 66L37 76M50 69L59 78M50 69L46 84',2.4)+spark(40,23),
  waves: moon+water+path('#44a6be','M7 59Q37 87 51 48Q61 23 88 46Q66 42 72 65L83 77Q46 99 15 72Z')+
    path('#26628e','M13 69Q46 89 59 54Q61 48 64 49Q53 71 78 79Q45 110 13 69')+line(mint,'M10 59Q34 80 49 51T86 44Q63 35 69 61',3)+dot(42,49,3,ivory),
  stars: spark(49,43,24)+path(gold,'M33 27 50 37 66 26 56 43 66 59 50 49 34 60 43 43Z')+dot(50,43,6,ivory)+spark(23,51,5)+spark(77,30,6)+spark(70,62,4)+
    line('#76bbd8','M19 63Q44 89 85 44M27 72Q53 90 84 57'),
  hourglass: path('#387891','M30 24H70Q70 42 53 50Q70 58 70 76H30Q30 60 47 50Q30 40 30 24',mint,2.5)+
    path(gold,'M37 35H63L50 48ZM33 73 50 63 67 73Z')+line(gold,'M24 21H76M24 79H76',6)+line(ivory,'M50 47V59',2),
  palm: land+path('#bb7547','M43 79Q57 52 49 27Q62 50 53 79Z')+
    path(teal,'M50 35Q23 32 17 54Q17 30 44 30Q27 24 20 31Q31 12 51 28Q62 10 78 22Q65 20 56 30Q87 21 84 49Q70 32 55 35Q74 41 68 57Q62 42 50 35Q32 44 33 57Q25 40 50 35')+
    line(gold,'M45 38 42 45M55 37 59 45',5)+line(ivory,'M45 68H52M48 58H55'),
  well: land+line('#eeb071','M25 63V36H75V63M49 35V60',3)+path(coral,'M14 37 50 16 86 37Z')+
    path('#cd8c67','M20 57H80V75Q50 89 20 75Z')+path(mint,'M20 57Q50 42 80 57Q50 72 20 57')+
    line(gold,'M20 66Q50 80 80 66M34 63V71M62 62V71M49 73V81',2)+path(gold,'M41 43H57L55 54H43Z'),
};

export function miniature(kind) {
  return `<svg class="cue-art" viewBox="0 0 100 100" aria-hidden="true">
    ${dot(50,50,48,dark)}${dot(50,50,44,'#263968')}${dot(50,50,37,'#334579')}
    ${spark(24,27,3)}${spark(77,36,3)}${dot(32,17,1.3,mint)}${dot(66,15,1,ivory)}
    ${dot(15,48,1.2,gold)}${dot(86,53,1.5,ivory)}${drawings[kind]}
    <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="1.6"/>
  </svg>`;
}

export const motifs = Object.keys(drawings);
