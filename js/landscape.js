// An original two-colourway landscape. The palette follows the active theme.
export function landscape() {
  const tree = (x,y,k) => `<g transform="translate(${x} ${y}) scale(${k})">
    <path fill="var(--pine)" d="M0 0C-26-10-13-74 0-110C13-74 26-10 0 0"/>
    <path fill="var(--pineLight)" d="M0-6Q-21-22 0-110L-3-40L6-59L-3-27L3-35Z"/>
    <path stroke="var(--pine)" stroke-width="3" d="M0 6V-34"/></g>`;
  const tower = (x,y,k) => `<g transform="translate(${x} ${y}) scale(${k})">
    <path fill="var(--walls)" d="M-11 0L-8-139H8L11 0Z"/>
    <path fill="var(--shade)" d="M2 0V-135H8L11 0"/>
    <path fill="var(--roof)" d="M-10-137L0-170L10-137M-14-105H14L9-97H-9M-13-78H13L10-73H-10"/>
    <path stroke="var(--gold)" stroke-width="2" d="M0-169V-181"/>
    <path stroke="var(--roof)" stroke-width="3" d="M-3-122V-112M3-122V-112"/></g>`;
  return `<svg class="landscape" viewBox="0 0 960 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="960" height="380" fill="var(--sky)"/>
    <g fill="var(--sun)">
      <circle opacity=".12" cx="346" cy="145" r="114"/><circle opacity=".2" cx="346" cy="145" r="85"/>
      <circle cx="346" cy="145" r="58"/><circle class="eclipse" cx="365" cy="126" r="53" fill="var(--sky)"/>
    </g>
    <g stroke="var(--sun)" fill="none" opacity=".45"><circle cx="346" cy="145" r="141"/><circle cx="346" cy="145" r="148" stroke-dasharray="2 7"/></g>
    <g class="starscape" fill="#fff8dc">${Array.from({length:53},(_,i)=>`<circle cx="${i*349%960}" cy="${i*127%184}" r="${i%3*.55+.65}"/>`).join('')}</g>
    <g fill="var(--mist)" opacity=".64"><path d="M0 125Q54 110 99 111T224 135H0M428 126Q467 117 506 118Q590 94 627 116L714 126ZM282 166H126Q155 153 177 160Q198 142 235 159Z"/></g>
    <path fill="var(--far)" d="M0 98L97 132L195 192L288 177L430 211L527 146L600 174L720 114L808 168L960 64V319H0"/>
    <path fill="var(--near)" d="M0 140Q172 174 248 230Q402 191 516 241Q660 177 747 191L960 117V297H0"/>
    <path fill="var(--lake)" d="M0 256H960V380H0Z"/>
    <g fill="var(--sun)" opacity=".57">${Array.from({length:17},(_,i)=>`<rect x="${290+(i*43%58)}" y="${259+i*7}" width="${20+(i*17%66)}" height="2.5" rx="2"/>`).join('')}</g>
    <g fill="none" stroke="var(--roof)" stroke-width="2.6" stroke-linecap="round">
    <path d="M180 99q11-2 19 6q7-13 20-13M225 74q8-1 13 4q3-9 13-9M462 99q8 0 14 6q6-7 14-7"/></g>
    ${tree(467,259,.52)}${tree(483,259,.82)}${tree(510,255,.54)}${tree(779,254,1.1)}${tree(807,255,.77)}
    ${tower(551,259,.92)}${tower(712,255,1.22)}
    <path fill="var(--walls)" d="M492 261V220H560V183H548V177H686V209H747V259Z"/>
    <path fill="var(--shade)" d="M633 183H685V209H746V259H660V223L633 213ZM493 222H555V260H493Z"/>
    <path fill="var(--roof)" d="M553 179C549 144 584 140 617 107C649 139 686 144 681 179ZM490 220Q489 204 522 187Q557 203 555 220ZM679 209Q684 187 712 178Q743 193 748 209Z"/>
    <path fill="var(--pineLight)" d="M558 175Q560 151 612 115Q578 148 579 175Z"/>
    <path fill="none" stroke="var(--gold)" stroke-width="3" d="M617 110V86m8 2a10 10 0 1 1-14-12"/>
    <path stroke="var(--roof)" stroke-width="4" d="M545 181H688M556 211H682M490 221H556M673 211H749"/>
    <g fill="var(--roof)">${Array.from({length:6},(_,i)=>`<path d="M${564+i*19} 258v-26q7-15 14 0v26Z"/><path d="M${569+i*19} 202v-9q3-7 6 0v9Z"/>`).join('')}</g>
    <path fill="var(--pine)" d="M0 221Q94 211 189 260H0M407 264Q526 233 642 251T960 192V276Z"/>
    <path fill="var(--near)" d="M0 286Q52 271 116 296T290 315L0 332M960 258Q780 283 633 310L810 342H960Z"/>
    ${tree(59,298,2.07)}${tree(99,302,1.37)}${tree(126,301,.96)}${tree(873,315,1.8)}${tree(911,310,2.28)}
    <path fill="var(--pine)" d="M0 271Q74 264 144 319T442 388H0ZM960 283Q837 266 753 324T498 380H960Z"/>
    <g stroke="var(--mist)" opacity=".48" stroke-linecap="round" stroke-width="3"><path d="M427 316H563M511 301H610M196 280H277M240 290H295M422 333H465M371 347H493"/></g>
    </svg>`;
}
