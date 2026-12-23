import type { CSSProperties } from 'react';
import { coverVars, getCoverStyle, type MotifId } from '@/lib/cover';

type CoverProps = {
  title: string;
  styleId?: string | null;
  series?: string;
  year?: number;
};

function Motif({ motif }: { motif: MotifId }) {
  switch (motif) {
    case 'manor':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-bg2)" />
          <circle cx="462" cy="250" r="64" fill="var(--c-ink)" opacity="0.9" />
          <circle cx="448" cy="238" r="10" fill="var(--c-bg2)" opacity="0.25" />
          <circle cx="480" cy="270" r="16" fill="var(--c-bg2)" opacity="0.2" />
          {[80, 150, 225, 330, 380, 520].map((x, i) => (
            <circle key={x} cx={x} cy={130 + ((i * 53) % 120)} r={i % 2 ? 2 : 3} fill="var(--c-ink)" opacity="0.65" />
          ))}
          <path d="M0 560 Q120 500 260 545 T600 520 V900 H0 Z" fill="var(--c-mid)" opacity="0.55" />
          <path d="M0 660 Q170 590 330 640 T600 618 V900 H0 Z" fill="var(--c-mid)" />
          <rect x="384" y="310" width="24" height="90" fill="var(--c-bg2)" />
          <rect x="200" y="322" width="24" height="80" fill="var(--c-bg2)" />
          <polygon points="168,402 298,310 430,402" fill="var(--c-bg2)" />
          <polygon points="168,402 298,310 430,402" fill="none" stroke="var(--c-accent)" strokeWidth="3" />
          <rect x="190" y="400" width="220" height="210" fill="var(--c-ink)" />
          <rect x="276" y="288" width="44" height="28" fill="var(--c-accent)" />
          {[216, 262, 322, 368].map(x => (
            <g key={x}>
              <rect x={x} y="438" width="26" height="42" fill="var(--c-bg2)" />
              <rect x={x} y="500" width="26" height="42" fill="var(--c-bg2)" />
              <rect x={x + 4} y="442" width="18" height="34" fill="var(--c-accent)" />
              <rect x={x + 4} y="504" width="18" height="34" fill="var(--c-accent)" opacity="0.85" />
            </g>
          ))}
          <rect x="284" y="540" width="34" height="70" fill="var(--c-bg2)" />
          <circle cx="312" cy="576" r="3" fill="var(--c-accent)" />
          <path d="M0 812 Q160 760 320 796 T600 780 V900 H0 Z" fill="var(--c-bg2)" />
          <path d="M120 790 Q80 700 60 610 M120 790 Q95 710 140 640 M120 790 Q60 745 20 700" stroke="var(--c-bg2)" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M360 780 Q320 690 300 600 M360 780 Q345 700 390 640 M360 780 Q305 735 270 690" stroke="var(--c-bg2)" strokeWidth="11" fill="none" strokeLinecap="round" />
          <rect x="84" y="742" width="12" height="70" fill="var(--c-ink)" />
          <rect x="342" y="742" width="12" height="70" fill="var(--c-ink)" />
        </>
      );
    case 'city':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-bg2)" />
          <circle cx="300" cy="300" r="165" fill="var(--c-mid)" opacity="0.6" />
          <circle cx="300" cy="300" r="120" fill="var(--c-ink)" opacity="0.14" />
          <ellipse cx="140" cy="380" rx="170" ry="28" fill="var(--c-ink)" opacity="0.12" />
          <ellipse cx="470" cy="430" rx="200" ry="34" fill="var(--c-ink)" opacity="0.1" />
          <rect x="290" y="478" width="300" height="150" fill="var(--c-bg)" />
          {[308, 334, 386, 412, 438, 490, 516, 542].map(x => (
            <rect key={x} x={x} y="500" width="12" height="26" fill="var(--c-accent)" opacity="0.8" />
          ))}
          <rect x="392" y="232" width="44" height="330" fill="var(--c-bg)" />
          <polygon points="392,232 414,168 436,232" fill="var(--c-bg)" />
          <line x1="414" y1="168" x2="414" y2="140" stroke="var(--c-accent)" strokeWidth="4" />
          <circle cx="414" cy="292" r="25" fill="var(--c-ink)" />
          <circle cx="414" cy="292" r="19" fill="none" stroke="var(--c-bg2)" strokeWidth="3" />
          <path d="M414 292 L414 278 M414 292 L426 298" stroke="var(--c-bg2)" strokeWidth="4" strokeLinecap="round" />
          <rect x="0" y="622" width="600" height="278" fill="var(--c-mid)" opacity="0.5" />
          {[660, 700, 742, 786, 830].map((y, i) => (
            <path key={y} d={`M${40 + i * 36} ${y} Q140 ${y - 18} 240 ${y} T440 ${y} T${600} ${y}`} stroke="var(--c-ink)" strokeWidth="3" fill="none" opacity="0.18" />
          ))}
          <path d="M126 760 L132 560 Q170 540 204 560 L212 760 Z" fill="var(--c-bg2)" />
          <circle cx="168" cy="528" r="30" fill="var(--c-bg2)" />
          <ellipse cx="168" cy="510" rx="44" ry="16" fill="var(--c-bg)" />
          <path d="M186 600 L220 700" stroke="var(--c-bg2)" strokeWidth="14" strokeLinecap="round" />
          <path d="M436 760 L444 566 Q482 548 516 566 L522 760 Z" fill="var(--c-bg2)" />
          <circle cx="480" cy="534" r="26" fill="var(--c-bg2)" />
          <rect x="452" y="506" width="56" height="16" fill="var(--c-bg)" />
          <circle cx="352" cy="556" r="9" fill="var(--c-accent)" />
          <circle cx="352" cy="556" r="24" fill="var(--c-accent)" opacity="0.18" />
          <line x1="352" y1="566" x2="352" y2="760" stroke="var(--c-bg2)" strokeWidth="8" />
        </>
      );
    case 'links':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-ink)" opacity="0.94" />
          <circle cx="430" cy="236" r="62" fill="var(--c-accent)" />
          <path d="M0 452 Q150 420 300 448 T600 436 V560 H0 Z" fill="var(--c-mid)" opacity="0.8" />
          <path d="M0 520 Q150 470 300 512 T600 486 V900 H0 Z" fill="var(--c-mid)" />
          <path d="M0 640 Q180 590 340 626 T600 604 V900 H0 Z" fill="var(--c-bg)" opacity="0.95" />
          <line x1="158" y1="318" x2="158" y2="560" stroke="var(--c-bg2)" strokeWidth="9" />
          <polygon points="162,318 244,344 162,378" fill="var(--c-accent)" />
          <rect x="404" y="596" width="120" height="14" rx="7" fill="var(--c-bg2)" />
          <line x1="464" y1="600" x2="464" y2="532" stroke="var(--c-bg2)" strokeWidth="6" />
          <polygon points="464,532 512,548 464,566" fill="var(--c-accent)" />
          <ellipse cx="180" cy="640" rx="90" ry="24" fill="var(--c-accent)" opacity="0.75" />
          <path d="M96 566 Q96 536 130 536 Q166 536 166 566 V646 H96 Z" fill="var(--c-bg2)" />
          <line x1="131" y1="566" x2="131" y2="606" stroke="var(--c-ink)" strokeWidth="7" />
          <line x1="112" y1="584" x2="150" y2="584" stroke="var(--c-ink)" strokeWidth="7" />
          <rect x="470" y="430" width="84" height="64" fill="var(--c-bg2)" />
          <polygon points="460,430 512,398 564,430" fill="var(--c-bg)" />
          <rect x="486" y="448" width="14" height="18" fill="var(--c-accent)" />
          <rect x="520" y="448" width="14" height="18" fill="var(--c-accent)" />
          <circle cx="300" cy="608" r="7" fill="var(--c-bg2)" />
          <line x1="300" y1="608" x2="300" y2="670" stroke="var(--c-bg2)" strokeWidth="6" />
          <path d="M0 760 Q160 716 320 752 T600 736 V900 H0 Z" fill="var(--c-bg2)" opacity="0.9" />
        </>
      );
    case 'liner':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-bg2)" />
          <circle cx="300" cy="238" r="112" fill="var(--c-accent)" opacity="0.92" />
          <polygon points="300,132 340,250 300,368 260,250" fill="var(--c-ink)" />
          <polygon points="300,170 324,250 300,330 276,250" fill="var(--c-bg2)" />
          {[80, 140, 210, 400, 470, 540].map((x, i) => (
            <line key={x} x1={x} y1={120 + (i % 3) * 40} x2={x + 22} y2={120 + (i % 3) * 40} stroke="var(--c-ink)" strokeWidth="3" opacity="0.6" />
          ))}
          <rect x="0" y="568" width="600" height="332" fill="var(--c-bg)" />
          {[610, 660, 710, 760, 810].map((y, i) => (
            <path key={y} d={`M0 ${y} Q100 ${y - 16} 200 ${y} T400 ${y} T600 ${y}`} stroke="var(--c-ink)" strokeWidth="3" fill="none" opacity={0.18 - i * 0.02} />
          ))}
          <polygon points="112,706 524,706 474,792 160,792" fill="var(--c-bg2)" />
          <polygon points="112,706 524,706 516,724 120,724" fill="var(--c-accent)" />
          <rect x="188" y="628" width="250" height="80" fill="var(--c-ink)" />
          <rect x="222" y="600" width="180" height="34" fill="var(--c-ink)" />
          {[204, 234, 264, 294, 324, 354, 384, 410].map(x => (
            <rect key={x} x={x} y="654" width="16" height="22" fill="var(--c-bg2)" />
          ))}
          <rect x="250" y="548" width="30" height="58" fill="var(--c-accent)" />
          <rect x="320" y="548" width="30" height="58" fill="var(--c-accent)" />
          <rect x="250" y="548" width="30" height="12" fill="var(--c-bg2)" />
          <rect x="320" y="548" width="30" height="12" fill="var(--c-bg2)" />
          <line x1="170" y1="630" x2="170" y2="520" stroke="var(--c-ink)" strokeWidth="5" />
          <line x1="456" y1="630" x2="456" y2="520" stroke="var(--c-ink)" strokeWidth="5" />
          <circle cx="160" cy="500" r="28" fill="var(--c-ink)" opacity="0.2" />
          <circle cx="210" cy="480" r="40" fill="var(--c-ink)" opacity="0.16" />
          <circle cx="270" cy="450" r="48" fill="var(--c-ink)" opacity="0.12" />
          <circle cx="350" cy="430" r="36" fill="var(--c-ink)" opacity="0.1" />
          <path d="M330 568 L346 552 L362 568" stroke="var(--c-accent)" strokeWidth="4" fill="none" />
        </>
      );
    case 'study':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-bg)" />
          <rect x="0" y="640" width="600" height="260" fill="var(--c-bg2)" opacity="0.75" />
          <rect x="322" y="238" width="200" height="270" fill="var(--c-bg2)" stroke="var(--c-accent)" strokeWidth="8" />
          <circle cx="430" cy="318" r="42" fill="var(--c-ink)" />
          <path d="M322 430 L372 396 L418 418 L462 382 L522 420 V508 H322 Z" fill="var(--c-bg)" />
          <line x1="422" y1="238" x2="422" y2="508" stroke="var(--c-accent)" strokeWidth="6" />
          <line x1="322" y1="372" x2="522" y2="372" stroke="var(--c-accent)" strokeWidth="6" />
          <rect x="0" y="640" width="600" height="14" fill="var(--c-accent)" opacity="0.25" />
          <rect x="346" y="596" width="214" height="22" fill="var(--c-bg2)" />
          <rect x="366" y="618" width="16" height="150" fill="var(--c-bg2)" />
          <rect x="524" y="618" width="16" height="150" fill="var(--c-bg2)" />
          <rect x="380" y="350" width="12" height="120" fill="var(--c-bg2)" />
          <ellipse cx="386" cy="350" rx="46" ry="26" fill="var(--c-accent)" opacity="0.25" />
          <polygon points="356,352 416,352 400,306 372,306" fill="var(--c-accent)" />
          <path d="M404 560 Q404 510 452 510 Q500 510 500 560 L512 640 L420 640 Q396 612 404 560 Z" fill="var(--c-mid)" />
          <path d="M420 640 L504 640 L498 720 L430 720 Z" fill="var(--c-bg2)" />
          <path d="M150 570 Q150 520 190 520 Q230 520 230 570 L238 650 H146 Z" fill="var(--c-mid)" />
          <rect x="136" y="640" width="114" height="34" rx="10" fill="var(--c-mid)" />
          <path d="M420 584 Q452 560 486 584 L486 604 Q452 586 420 606 Z" fill="var(--c-ink)" />
          <line x1="453" y1="574" x2="453" y2="598" stroke="var(--c-bg2)" strokeWidth="3" />
          <ellipse cx="300" cy="806" rx="230" ry="46" fill="var(--c-bg2)" opacity="0.85" />
          <path d="M180 780 L260 760 L330 780 L250 800 Z" fill="var(--c-ink)" opacity="0.85" />
          <path d="M330 780 L410 748 L440 770 L370 800 Z" fill="var(--c-accent)" opacity="0.7" />
        </>
      );
    case 'train':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-bg2)" />
          <circle cx="300" cy="300" r="88" fill="var(--c-ink)" opacity="0.9" />
          <circle cx="332" cy="284" r="88" fill="var(--c-bg2)" opacity="0.85" />
          <path d="M0 500 Q140 440 290 490 T600 462 V640 H0 Z" fill="var(--c-mid)" opacity="0.6" />
          {[90, 130, 170, 440, 480, 520].map((x, i) => (
            <circle key={x} cx={x} cy={160 + (i % 3) * 44} r={i % 2 ? 2 : 3} fill="var(--c-ink)" opacity="0.65" />
          ))}
          <path d="M0 640 Q180 590 340 626 T600 610 V900 H0 Z" fill="var(--c-ink)" opacity="0.9" />
          <rect x="148" y="452" width="236" height="118" rx="20" fill="var(--c-bg)" />
          <rect x="356" y="390" width="128" height="180" rx="8" fill="var(--c-bg)" />
          <rect x="348" y="378" width="144" height="22" rx="6" fill="var(--c-bg2)" />
          <rect x="236" y="330" width="34" height="128" rx="8" fill="var(--c-bg)" />
          <rect x="226" y="318" width="54" height="20" rx="6" fill="var(--c-bg2)" />
          <rect x="362" y="414" width="50" height="52" rx="6" fill="var(--c-accent)" />
          <rect x="426" y="414" width="44" height="52" rx="6" fill="var(--c-accent)" opacity="0.85" />
          {[176, 212, 248, 284, 320].map(x => (
            <circle key={x} cx={x + 16} cy="510" r="14" fill="var(--c-accent)" />
          ))}
          <rect x="154" y="476" width="28" height="16" rx="4" fill="var(--c-ink)" />
          <polygon points="148,548 118,596 548,596 548,572 484,548" fill="var(--c-bg2)" />
          <circle cx="236" cy="588" r="38" fill="var(--c-bg2)" stroke="var(--c-accent)" strokeWidth="7" />
          <circle cx="352" cy="588" r="38" fill="var(--c-bg2)" stroke="var(--c-accent)" strokeWidth="7" />
          <circle cx="454" cy="592" r="30" fill="var(--c-bg2)" stroke="var(--c-accent)" strokeWidth="6" />
          <circle cx="236" cy="588" r="9" fill="var(--c-ink)" />
          <circle cx="352" cy="588" r="9" fill="var(--c-ink)" />
          <circle cx="454" cy="592" r="7" fill="var(--c-ink)" />
          <circle cx="180" cy="424" r="26" fill="var(--c-ink)" opacity="0.2" />
          <circle cx="140" cy="384" r="36" fill="var(--c-ink)" opacity="0.16" />
          <circle cx="196" cy="356" r="34" fill="var(--c-ink)" opacity="0.14" />
          <circle cx="248" cy="318" r="28" fill="var(--c-ink)" opacity="0.12" />
          <circle cx="160" cy="534" r="16" fill="var(--c-accent)" />
          <path d="M160 520 L60 490 M160 534 L40 540" stroke="var(--c-accent)" strokeWidth="4" opacity="0.4" />
          <line x1="30" y1="640" x2="560" y2="640" stroke="var(--c-bg2)" strokeWidth="8" opacity="0.65" />
          <line x1="30" y1="658" x2="560" y2="658" stroke="var(--c-bg2)" strokeWidth="5" opacity="0.45" />
        </>
      );
    case 'village':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-bg2)" />
          <circle cx="468" cy="226" r="58" fill="var(--c-ink)" opacity="0.9" />
          {[70, 140, 220, 330, 520].map((x, i) => (
            <circle key={x} cx={x} cy={120 + ((i * 47) % 120)} r={i % 2 ? 2 : 3} fill="var(--c-ink)" opacity="0.6" />
          ))}
          <path d="M0 570 Q150 510 300 552 T600 522 V900 H0 Z" fill="var(--c-mid)" opacity="0.65" />
          <path d="M0 650 Q170 590 330 634 T600 610 V900 H0 Z" fill="var(--c-mid)" />
          <rect x="238" y="360" width="74" height="230" fill="var(--c-ink)" opacity="0.92" />
          <polygon points="224,362 275,250 326,362" fill="var(--c-bg2)" />
          <line x1="275" y1="250" x2="275" y2="214" stroke="var(--c-accent)" strokeWidth="6" />
          <line x1="259" y1="230" x2="291" y2="230" stroke="var(--c-accent)" strokeWidth="6" />
          <rect x="190" y="488" width="190" height="110" fill="var(--c-ink)" opacity="0.88" />
          <polygon points="176,490 285,418 396,490" fill="var(--c-bg2)" />
          <rect x="258" y="526" width="34" height="72" fill="var(--c-bg2)" />
          <circle cx="285" cy="400" r="18" fill="var(--c-accent)" />
          <rect x="56" y="530" width="120" height="96" fill="var(--c-ink)" opacity="0.88" />
          <polygon points="42,532 116,470 190,532" fill="var(--c-bg2)" />
          <rect x="78" y="556" width="24" height="28" fill="var(--c-accent)" />
          <rect x="126" y="556" width="24" height="28" fill="var(--c-accent)" />
          <rect x="102" y="590" width="26" height="36" fill="var(--c-bg2)" />
          <rect x="426" y="548" width="124" height="98" fill="var(--c-ink)" opacity="0.88" />
          <polygon points="412,550 488,488 564,550" fill="var(--c-bg2)" />
          <rect x="448" y="574" width="24" height="28" fill="var(--c-accent)" />
          <rect x="502" y="574" width="24" height="28" fill="var(--c-accent)" />
          <rect x="430" y="490" width="12" height="40" fill="var(--c-bg2)" />
          <circle cx="204" cy="666" r="10" fill="var(--c-bg2)" />
          <path d="M204 676 L204 734" stroke="var(--c-bg2)" strokeWidth="14" />
          <path d="M154 744 Q154 704 176 704 Q198 704 198 744 Z" fill="var(--c-bg2)" />
          <path d="M326 736 Q326 694 350 694 Q374 694 374 736 Z" fill="var(--c-bg2)" />
          <path d="M94 782 Q94 742 118 742 Q142 742 142 782 Z" fill="var(--c-bg2)" />
          <path d="M448 780 Q448 738 472 738 Q496 738 496 780 Z" fill="var(--c-bg2)" />
          <path d="M190 900 Q280 780 380 730 Q410 760 420 820 L440 900 Z" fill="var(--c-bg2)" opacity="0.7" />
        </>
      );
    case 'cliff':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-bg2)" />
          <circle cx="420" cy="232" r="86" fill="var(--c-accent)" />
          <ellipse cx="390" cy="210" rx="70" ry="40" fill="var(--c-bg2)" opacity="0.3" />
          {[100, 180, 500].map((x, i) => (
            <circle key={x} cx={x} cy={130 + i * 46} r="2.5" fill="var(--c-ink)" opacity="0.6" />
          ))}
          <rect x="0" y="520" width="600" height="380" fill="var(--c-mid)" />
          {[560, 600, 646, 700, 760, 820].map((y, i) => (
            <path key={y} d={`M${20 + i * 20} ${y} Q120 ${y - 16} 220 ${y} T420 ${y} T600 ${y}`} stroke="var(--c-ink)" strokeWidth="3" fill="none" opacity="0.2" />
          ))}
          <path d="M120 430 Q150 410 170 430 M160 458 Q184 442 200 458" stroke="var(--c-bg2)" strokeWidth="5" fill="none" strokeLinecap="round" />
          <polygon points="238,900 296,560 392,420 600,356 600,900" fill="var(--c-bg2)" />
          <path d="M296 560 L392 420 L600 356" stroke="var(--c-accent)" strokeWidth="4" fill="none" opacity="0.5" />
          <rect x="430" y="300" width="118" height="106" fill="var(--c-ink)" />
          <polygon points="414,302 489,240 564,302" fill="var(--c-bg2)" />
          <polygon points="414,302 489,240 564,302" fill="none" stroke="var(--c-accent)" strokeWidth="4" />
          <rect x="458" y="330" width="26" height="36" fill="var(--c-accent)" />
          <rect x="500" y="330" width="26" height="36" fill="var(--c-bg2)" />
          <rect x="476" y="368" width="28" height="38" fill="var(--c-bg2)" />
          <rect x="420" y="406" width="140" height="10" fill="var(--c-accent)" opacity="0.7" />
          {[430, 460, 490, 520, 550].map(x => (
            <rect key={x} x={x} y="382" width="6" height="34" fill="var(--c-bg2)" />
          ))}
          <rect x="548" y="270" width="18" height="60" fill="var(--c-bg2)" />
          <path d="M430 500 Q470 476 512 496 Q486 516 452 516 Z" fill="var(--c-ink)" opacity="0.85" />
          <path d="M320 700 Q350 670 380 700 M360 650 Q390 622 420 650" stroke="var(--c-ink)" strokeWidth="3" fill="none" opacity="0.35" />
        </>
      );
    case 'crooked':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-bg2)" />
          <circle cx="300" cy="222" r="102" fill="var(--c-mid)" opacity="0.5" />
          <circle cx="300" cy="222" r="68" fill="var(--c-ink)" opacity="0.16" />
          {[90, 160, 480, 530].map((x, i) => (
            <circle key={x} cx={x} cy={130 + (i % 2) * 54} r="2.5" fill="var(--c-ink)" opacity="0.6" />
          ))}
          <path d="M0 560 Q150 520 300 548 T600 530 V900 H0 Z" fill="var(--c-mid)" opacity="0.6" />
          <g transform="rotate(-7 300 440)">
            <rect x="392" y="232" width="26" height="76" fill="var(--c-bg2)" />
            <polygon points="160,398 300,272 440,398" fill="var(--c-bg2)" />
            <polygon points="160,398 300,272 440,398" fill="none" stroke="var(--c-accent)" strokeWidth="4" />
            <rect x="236" y="312" width="36" height="34" fill="var(--c-accent)" />
            <rect x="182" y="396" width="236" height="170" fill="var(--c-ink)" />
            {[206, 258, 332, 382].map(x => (
              <g key={x}>
                <rect x={x} y="424" width="28" height="42" fill="var(--c-bg2)" />
                <rect x={x + 4} y="428" width="20" height="34" fill="var(--c-accent)" />
              </g>
            ))}
            <rect x="280" y="490" width="40" height="76" fill="var(--c-bg2)" />
            <circle cx="310" cy="530" r="3" fill="var(--c-accent)" />
          </g>
          <line x1="392" y1="548" x2="520" y2="580" stroke="var(--c-bg2)" strokeWidth="12" strokeLinecap="round" />
          <line x1="398" y1="606" x2="532" y2="558" stroke="var(--c-bg2)" strokeWidth="9" strokeLinecap="round" />
          <path d="M0 720 Q170 670 330 706 T600 688 V900 H0 Z" fill="var(--c-bg2)" />
        </>
      );
    case 'typewriter':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-mid)" />
          <polygon points="110,160 490,132 512,660 92,676" fill="var(--c-ink)" />
          <polygon points="110,160 490,132 512,660 92,676" fill="none" stroke="var(--c-bg2)" strokeWidth="4" opacity="0.35" />
          {[64, 92, 120, 148].map((dy, i) => (
            <g key={dy}>
              <rect x="140" y={210 + dy} width={i === 3 ? 190 : 330} height="10" rx="5" fill="var(--c-bg2)" opacity="0.28" />
              <rect x="300" y={238 + dy} width={i === 3 ? 90 : 170} height="10" rx="5" fill="var(--c-bg2)" opacity="0.2" />
            </g>
          ))}
          <text x="302" y="430" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="104" fill="var(--c-bg2)" letterSpacing="8">
            A B C
          </text>
          <path d="M150 452 Q160 420 182 452 M196 458 Q204 430 226 458" stroke="var(--c-accent)" strokeWidth="7" fill="none" strokeLinecap="round" />
          <rect x="240" y="470" width="130" height="16" rx="8" fill="var(--c-accent)" />
          <rect x="268" y="596" width="64" height="52" fill="var(--c-bg2)" opacity="0.85" />
          <line x1="180" y1="640" x2="244" y2="600" stroke="var(--c-accent)" strokeWidth="6" />
          <line x1="420" y1="640" x2="360" y2="600" stroke="var(--c-accent)" strokeWidth="6" />
          <path d="M70 676 Q80 640 110 640 L520 620 Q556 624 552 664 L548 792 Q544 822 510 826 L150 844 Q104 840 96 800 Z" fill="var(--c-bg2)" />
          <path d="M70 676 Q80 640 110 640 L520 620 Q556 624 552 664 L548 700 L96 724 Z" fill="var(--c-bg)" opacity="0.55" />
          {[0, 1, 2].map(row =>
            Array.from({ length: 8 - row }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={150 + row * 34 + col * 54}
                cy={704 + row * 42 + (col * 8)}
                r="17"
                fill={row === 0 && col === 7 ? 'var(--c-accent)' : 'var(--c-ink)'}
                stroke="var(--c-bg2)"
                strokeWidth="4"
              />
            ))
          )}
          <rect x="410" y="740" width="108" height="22" rx="11" fill="var(--c-accent)" />
          <path d="M70 676 L30 700 L60 724" stroke="var(--c-bg2)" strokeWidth="10" fill="none" strokeLinecap="round" />
        </>
      );
    case 'nile':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-bg2)" />
          <circle cx="318" cy="258" r="108" fill="var(--c-ink)" />
          {[110, 170, 520, 560].map((x, i) => (
            <circle key={x} cx={x} cy={140 + (i % 2) * 50} r="2.5" fill="var(--c-ink)" opacity="0.6" />
          ))}
          <polygon points="70,520 214,330 358,520" fill="var(--c-mid)" />
          <polygon points="260,520 402,368 548,520" fill="var(--c-bg2)" opacity="0.85" />
          <polygon points="404,520 480,420 556,520" fill="var(--c-mid)" opacity="0.85" />
          <rect x="0" y="560" width="600" height="340" fill="var(--c-mid)" opacity="0.6" />
          <rect x="0" y="640" width="600" height="260" fill="var(--c-bg)" opacity="0.5" />
          {[586, 640, 700, 770, 830].map((y, i) => (
            <path key={y} d={`M0 ${y} Q100 ${y - 14} 200 ${y} T400 ${y} T600 ${y}`} stroke="var(--c-ink)" strokeWidth="3" fill="none" opacity="0.2" />
          ))}
          <path d="M112 760 Q86 640 96 520 Q100 470 64 430" stroke="var(--c-bg2)" strokeWidth="16" fill="none" strokeLinecap="round" />
          <path d="M64 430 Q20 390 10 450 M64 430 Q40 380 100 396 M64 430 Q112 386 130 436 M64 430 Q116 430 136 486" stroke="var(--c-bg2)" strokeWidth="9" fill="none" strokeLinecap="round" />
          <polygon points="292,572 522,572 496,610 314,610" fill="var(--c-bg2)" />
          <rect x="344" y="532" width="128" height="42" fill="var(--c-ink)" />
          <rect x="372" y="502" width="48" height="34" fill="var(--c-bg2)" />
          <rect x="382" y="486" width="12" height="20" fill="var(--c-bg2)" />
          <rect x="404" y="486" width="12" height="20" fill="var(--c-bg2)" />
          <rect x="396" y="500" width="16" height="36" fill="var(--c-accent)" />
          {[352, 374, 396, 418, 440, 458].map(x => (
            <rect key={x} x={x} y="548" width="12" height="14" fill="var(--c-accent)" />
          ))}
          <line x1="318" y1="572" x2="318" y2="530" stroke="var(--c-ink)" strokeWidth="5" />
          <path d="M188 300 Q204 286 220 300 M228 326 Q242 314 256 326" stroke="var(--c-bg2)" strokeWidth="4" fill="none" opacity="0.65" />
          <path d="M390 690 Q424 672 458 692" stroke="var(--c-ink)" strokeWidth="4" fill="none" opacity="0.4" />
        </>
      );
    case 'island':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-bg2)" />
          <ellipse cx="190" cy="220" rx="150" ry="44" fill="var(--c-mid)" opacity="0.6" />
          <ellipse cx="440" cy="180" rx="130" ry="36" fill="var(--c-mid)" opacity="0.5" />
          <ellipse cx="330" cy="286" rx="190" ry="40" fill="var(--c-mid)" opacity="0.4" />
          <polygon points="430,190 388,270 424,274 380,366 448,292 414,286 462,204" fill="var(--c-accent)" />
          <path d="M388 270 L424 274 L414 286 Z" fill="var(--c-accent)" opacity="0.7" />
          <rect x="0" y="602" width="600" height="298" fill="var(--c-mid)" opacity="0.55" />
          {[630, 670, 716, 764, 816].map((y, i) => (
            <path key={y} d={`M0 ${y} Q80 ${y - 20} 160 ${y} T330 ${y} T500 ${y} T600 ${y}`} stroke="var(--c-bg2)" strokeWidth={i < 2 ? 8 : 5} fill="none" opacity="0.7" />
          ))}
          <polygon points="108,736 204,566 296,500 392,552 468,660 534,742" fill="var(--c-bg2)" />
          <polygon points="204,566 296,500 318,540 242,596" fill="var(--c-bg)" opacity="0.6" />
          <rect x="282" y="418" width="96" height="78" fill="var(--c-bg)" />
          <polygon points="268,420 330,366 392,420" fill="var(--c-bg2)" />
          <polygon points="268,420 330,366 392,420" fill="none" stroke="var(--c-accent)" strokeWidth="3" opacity="0.7" />
          <rect x="310" y="440" width="26" height="32" fill="var(--c-accent)" />
          <rect x="352" y="398" width="14" height="34" fill="var(--c-bg2)" />
          <circle cx="336" cy="456" r="44" fill="var(--c-accent)" opacity="0.12" />
          {Array.from({ length: 10 }).map((_, i) => {
            const x = 150 + i * 33;
            const y = 752 - Math.abs(4.5 - i) * 4;
            return (
              <g key={i} fill="var(--c-ink)" opacity={0.85}>
                <circle cx={x} cy={y} r="6" />
                <path d={`M${x - 6} ${y + 6} L${x + 6} ${y + 6} L${x + 4} ${y + 38} L${x - 4} ${y + 38} Z`} />
              </g>
            );
          })}
          <path d="M0 850 Q150 820 300 848 T600 832 V900 H0 Z" fill="var(--c-bg)" opacity="0.85" />
        </>
      );
    case 'garden':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-mid)" />
          <circle cx="300" cy="292" r="94" fill="var(--c-ink)" opacity="0.9" />
          <path d="M0 470 Q120 420 240 458 Q160 530 60 560 Z" fill="var(--c-bg2)" opacity="0.6" />
          <path d="M600 440 Q470 400 360 446 Q440 520 540 556 Z" fill="var(--c-bg2)" opacity="0.6" />
          <rect x="98" y="430" width="44" height="380" fill="var(--c-bg2)" />
          <rect x="458" y="430" width="44" height="380" fill="var(--c-bg2)" />
          <path d="M98 440 Q98 330 300 330 Q502 330 502 440" fill="none" stroke="var(--c-bg2)" strokeWidth="42" />
          <path d="M120 430 Q180 360 300 352 Q420 360 480 430" fill="none" stroke="var(--c-ink)" strokeWidth="3" opacity="0.25" />
          {[130, 190, 300, 410, 470].map(x => (
            <g key={x}>
              <line x1={x} y1="512" x2={x} y2="640" stroke="var(--c-bg2)" strokeWidth="7" />
              <path d={`M${x - 26} 470 Q${x - 24} 518 ${x} 520 Q${x + 24} 518 ${x + 26} 470 Z`} fill="var(--c-ink)" opacity="0.92" />
              <path d={`M${x - 22} 494 Q${x - 18} 508 ${x} 510 Q${x + 18} 508 ${x + 22} 494 Z`} fill="var(--c-accent)" />
              <ellipse cx={x} cy="640" rx="32" ry="7" fill="var(--c-bg2)" />
            </g>
          ))}
          <path d="M40 690 Q150 650 300 680 T560 666 V900 H40 Z" fill="var(--c-bg)" opacity="0.85" />
          <path d="M240 700 Q300 640 360 700 Q300 742 240 700 Z" fill="var(--c-ink)" opacity="0.55" />
          <path d="M300 700 Q360 640 420 700 Q360 742 300 700 Z" fill="var(--c-bg2)" opacity="0.5" />
          <circle cx="140" cy="756" r="9" fill="var(--c-accent)" />
          <circle cx="470" cy="770" r="9" fill="var(--c-ink)" />
          <circle cx="300" cy="790" r="8" fill="var(--c-accent)" />
        </>
      );
    case 'notice':
      return (
        <>
          <rect width="600" height="900" fill="var(--c-mid)" />
          <rect x="0" y="510" width="600" height="390" fill="var(--c-mid)" />
          <path d="M0 560 Q120 520 220 548 T420 540 T600 520 V640 H0 Z" fill="var(--c-bg2)" opacity="0.35" />
          <rect x="64" y="452" width="130" height="110" fill="var(--c-ink)" opacity="0.75" />
          <polygon points="50,454 128,388 208,454" fill="var(--c-bg2)" opacity="0.8" />
          <rect x="90" y="480" width="24" height="28" fill="var(--c-accent)" />
          <rect x="142" y="480" width="24" height="28" fill="var(--c-bg2)" />
          <rect x="186" y="340" width="20" height="340" fill="var(--c-bg2)" />
          <rect x="396" y="340" width="20" height="340" fill="var(--c-bg2)" />
          <rect x="122" y="344" width="360" height="270" rx="8" fill="var(--c-bg2)" stroke="var(--c-accent)" strokeWidth="6" />
          <rect x="154" y="372" width="296" height="196" fill="var(--c-ink)" />
          <rect x="154" y="372" width="296" height="30" fill="var(--c-accent)" opacity="0.85" />
          <text x="302" y="428" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="38" letterSpacing="7" fill="var(--c-bg2)">
            NOTICE
          </text>
          {[444, 460, 476].map((y, i) => (
            <rect key={y} x={180 + i * 10} y={y} width={244 - i * 36} height="6" rx="3" fill="var(--c-bg2)" opacity="0.35" />
          ))}
          <text x="302" y="532" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="58" fill="var(--c-accent)">
            6.30
          </text>
          <rect x="238" y="546" width="128" height="7" rx="3.5" fill="var(--c-bg2)" opacity="0.4" />
          <circle cx="302" cy="386" r="7" fill="var(--c-bg2)" />
          <circle cx="302" cy="386" r="16" fill="var(--c-ink)" opacity="0.2" />
          <line x1="486" y1="380" x2="486" y2="340" stroke="var(--c-bg2)" strokeWidth="5" />
          <rect x="470" y="378" width="32" height="48" rx="8" fill="var(--c-bg2)" />
          <circle cx="486" cy="402" r="10" fill="var(--c-accent)" />
          <circle cx="486" cy="402" r="30" fill="var(--c-accent)" opacity="0.16" />
          <path d="M466 640 L472 610 Q486 590 500 610 L506 640 Z" fill="var(--c-ink)" />
          <ellipse cx="486" cy="640" rx="32" ry="7" fill="var(--c-bg2)" />
          <path d="M500 616 Q520 608 512 632" stroke="var(--c-ink)" strokeWidth="6" fill="none" />
          <path d="M0 770 Q160 730 320 762 T600 742 V900 H0 Z" fill="var(--c-bg)" opacity="0.75" />
          <circle cx="90" cy="700" r="7" fill="var(--c-accent)" />
          <circle cx="540" cy="690" r="7" fill="var(--c-ink)" />
        </>
      );
  }
}

export function BookCover({ title, styleId, series, year }: CoverProps) {
  const style = getCoverStyle(styleId);
  const cleanTitle = (title || 'Untitled').trim();
  const len = cleanTitle.length;
  const size = len > 34 ? 6.6 : len > 26 ? 7.6 : len > 18 ? 8.8 : len > 11 ? 10 : 11.4;
  const vars = { ...coverVars(style) } as CSSProperties;

  return (
    <div
      className={`book-cover bc-layout-${style.layout}`}
      data-style={style.id}
      style={vars}
      dir="ltr"
      aria-hidden="true"
    >
      <div className="bc-art">
        <svg viewBox="0 0 600 900" preserveAspectRatio="xMidYMid slice">
          <Motif motif={style.motif} />
        </svg>
      </div>
      <span className="bc-pages" aria-hidden="true" />
      <div className="bc-band bc-band-top">
        <span className="bc-author">AGATHA CHRISTIE</span>
      </div>
      <div className="bc-band bc-band-title">
        <span className="bc-series">{series || 'A NOVEL'}</span>
        <span className="bc-title" style={{ fontSize: `calc(${size} * 1cqw)` }}>
          {cleanTitle}
        </span>
      </div>
      <div className="bc-band bc-band-foot">
        <span>CHRISTIE ARCHIVE</span>
        <span>{year ?? ''}</span>
      </div>
      <div className="bc-grain" />
      <div className="bc-sheen" />
      <div className="bc-glare" />
    </div>
  );
}

export function BookSpine({ title, styleId, year }: { title: string; styleId?: string | null; year?: number }) {
  const style = getCoverStyle(styleId);
  const vars = { ...coverVars(style) } as CSSProperties;
  return (
    <div className="book-spine" data-style={style.id} style={vars} dir="ltr" aria-hidden="true">
      <span className="bs-band bs-band-top" />
      <span className="bs-cap bs-cap-top" />
      <span className="bs-author">AGATHA CHRISTIE</span>
      <span className="bs-title">{title}</span>
      <span className="bs-foot">
        <span>{year ?? ''}</span>
        <span className="bs-mark">CA</span>
      </span>
      <span className="bs-cap bs-cap-bottom" />
      <span className="bs-band bs-band-bottom" />
    </div>
  );
}
