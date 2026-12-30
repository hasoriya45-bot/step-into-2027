var e={w:1e3,h:1400},t=`#d9a24a`;function n(e,t){return e.map(([e,n],r)=>{let i=Array.from({length:5},(i,a)=>{let o=a/5*6.283+r;return`<ellipse cx="${(e+Math.cos(o)*t*.6).toFixed(1)}" cy="${(n+Math.sin(o)*t*.6).toFixed(1)}" rx="${t*.56}" ry="${t*.42}" transform="rotate(${(o*180/Math.PI).toFixed(0)} ${(e+Math.cos(o)*t*.6).toFixed(1)} ${(n+Math.sin(o)*t*.6).toFixed(1)})"/>`}).join(``);return`<g fill="${r%3?`#fff7ea`:`#ffe3e6`}">${i}</g><circle cx="${e}" cy="${n}" r="${t*.24}" fill="#f0c25e"/>`}).join(``)}var r=()=>{let e=``;for(let t=0;t<11;t++){let n=470+t*31,r=366-Math.sin(t*.32)*9,i=25-t*1.15;e+=`<path d="M${r-i} ${n} C${r-i*1.1} ${n+26} ${r-2} ${n+40} ${r+3} ${n+44} C${r+2} ${n+24} ${r-4} ${n+6} ${r-i} ${n}Z" fill="#2a1622"/>`,e+=`<path d="M${r+i} ${n} C${r+i*1.1} ${n+26} ${r+2} ${n+40} ${r-3} ${n+44} C${r-2} ${n+24} ${r+4} ${n+6} ${r+i} ${n}Z" fill="#3a2030"/>`,e+=`<path d="M${r+i*.8} ${n+6} q${-i*.4} 16 ${-i*.66} 27" stroke="#7a4a55" stroke-width="2" fill="none" opacity=".6"/>`}return e},i=i=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e.w} ${e.h}" width="${i}" height="${Math.round(i*e.h/e.w)}">
<defs>
  <linearGradient id="skirt0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b03a62"/><stop offset=".5" stop-color="#d7658a"/><stop offset="1" stop-color="#f1a3b4"/></linearGradient>
  <linearGradient id="skirt1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c2f56"/><stop offset=".5" stop-color="#c4527a"/><stop offset="1" stop-color="#e58ea6"/></linearGradient>
  <linearGradient id="coat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3d9"/><stop offset=".22" stop-color="#ecd9b4"/><stop offset=".55" stop-color="#d5bb8d"/><stop offset=".82" stop-color="#e3cda2"/><stop offset="1" stop-color="#fff0d2"/></linearGradient>
  <linearGradient id="coatFall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4d3a" stop-opacity="0"/><stop offset="1" stop-color="#6d3f3a" stop-opacity=".42"/></linearGradient>
  <linearGradient id="skinA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d39a72"/><stop offset=".5" stop-color="#b87a55"/><stop offset="1" stop-color="#d8a07a"/></linearGradient>
  <linearGradient id="veil" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#fff0d8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffd9cf" stop-opacity=".78"/><stop offset="1" stop-color="#ffe9c9" stop-opacity=".88"/></linearGradient>
  <linearGradient id="stole" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a02550"/><stop offset=".5" stop-color="#7c1a3e"/><stop offset="1" stop-color="#b33a60"/></linearGradient>
  <linearGradient id="leg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3e3c4"/><stop offset=".55" stop-color="#c7ac83"/><stop offset="1" stop-color="#ead7b2"/></linearGradient>
  <radialGradient id="hairA" cx=".42" cy=".3" r=".75"><stop offset="0" stop-color="#5a3643"/><stop offset=".55" stop-color="#2c1722"/><stop offset="1" stop-color="#1b0e17"/></radialGradient>
  <pattern id="buti" width="46" height="58" patternUnits="userSpaceOnUse"><g fill="none" stroke="#f6d28a" stroke-width="1.6"><path d="M23 12c7 6 7 14 0 20c-7-6-7-14 0-20z" fill="#f2c877" fill-opacity=".55"/><path d="M23 32v8M23 36c-5-1-8 1-9 5M23 36c5-1 8 1 9 5"/></g><circle cx="0" cy="50" r="2" fill="#f6d28a"/><circle cx="46" cy="50" r="2" fill="#f6d28a"/></pattern>
  <pattern id="jaal" width="44" height="60" patternUnits="userSpaceOnUse"><g fill="none" stroke="#b4853d" stroke-width="1.5" opacity=".62"><path d="M22 0C38 14 38 24 22 30C6 24 6 14 22 0zM22 30C38 44 38 54 22 60M22 30C6 44 6 54 22 60"/><path d="M22 9c5 5 5 11 0 15c-5-4-5-10 0-15z" fill="#c8994c" fill-opacity=".5"/><circle cx="0" cy="30" r="3" fill="#c8994c"/><circle cx="44" cy="30" r="3" fill="#c8994c"/></g></pattern>
  <pattern id="border" width="40" height="56" patternUnits="userSpaceOnUse"><rect width="40" height="56" fill="#c08a35"/><path d="M0 4h40M0 52h40" stroke="#ffe5a8" stroke-width="3"/><path d="M20 12c9 8 9 24 0 32c-9-8-9-24 0-32z" fill="#8f2147" stroke="#ffe5a8" stroke-width="2"/><circle cx="0" cy="28" r="5" fill="#ffe5a8"/><circle cx="40" cy="28" r="5" fill="#ffe5a8"/></pattern>
  <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
  <clipPath id="coatClip"><path d="M610 432C578 438 548 450 536 474C530 560 552 640 556 742C540 860 526 980 520 1096Q650 1122 782 1096C776 980 758 860 744 742C750 640 772 560 766 474C752 450 722 438 690 432Z"/></clipPath>
  <clipPath id="hemClip"><path d="M60 1262 Q338 1330 616 1262 L640 1400 L40 1400Z"/></clipPath>
</defs>

<!-- He -->
<g>
  <g fill="url(#leg)"><path d="M578 1070C572 1170 580 1260 588 1338L644 1338C650 1250 652 1160 648 1070Z"/><path d="M656 1070C654 1160 658 1250 664 1338L722 1338C730 1260 734 1170 728 1070Z"/></g>
  <g stroke="#a98a60" stroke-width="2.6" fill="none" opacity=".75">${[1268,1284,1299,1313,1326].map(e=>`<path d="M587 ${e}q28 9 57-1M664 ${e}q29 9 59-1"/>`).join(``)}</g>
  <path d="M582 1334q30 10 64 0q8 26-4 36q-30 8-58 0q-10-14-2-36z" fill="#8f2147"/><path d="M660 1334q32 10 66 0q8 22-2 36q-30 8-58 0q-12-12-6-36z" fill="#8f2147"/>
  <path d="M582 1339q32 9 64 0M660 1339q32 9 66 0" stroke="${t}" stroke-width="5" fill="none"/>

  <!-- arm on the outside -->
  <path d="M748 462C782 480 796 540 800 640C804 720 806 790 802 858L758 862C752 780 748 700 742 632Z" fill="url(#coat)"/><path d="M748 462C782 480 796 540 800 640C804 720 806 790 802 858L758 862C752 780 748 700 742 632Z" fill="url(#jaal)"/>
  <path d="M757 838l46-4l0 26l-45 4z" fill="url(#border)"/>
  <path d="M761 862q20 6 40-2q6 36-4 62q-10 16-22 8q-14-22-14-68z" fill="url(#skinA)"/>

  <!-- coat -->
  <path d="M610 432C578 438 548 450 536 474C530 560 552 640 556 742C540 860 526 980 520 1096Q650 1122 782 1096C776 980 758 860 744 742C750 640 772 560 766 474C752 450 722 438 690 432Z" fill="url(#coat)"/>
  <g clip-path="url(#coatClip)">
    <rect x="500" y="420" width="300" height="720" fill="url(#jaal)"/>
    <rect x="500" y="700" width="300" height="430" fill="url(#coatFall)"/>
    <path d="M650 440C646 600 652 700 650 1130" stroke="#8d6a3c" stroke-width="3" fill="none"/>
    <path d="M650 800L632 1130L668 1130Z" fill="#7a4d3a" opacity=".55"/>
    <path d="M556 742C600 756 700 756 744 742" stroke="#8d6a3c" stroke-width="2.4" fill="none" opacity=".7"/>
    <g stroke="#fff6df" stroke-width="16" fill="none" opacity=".5" filter="url(#soft)"><path d="M540 480C536 560 558 640 560 742C544 860 532 980 526 1096"/></g>
    <g stroke="#7a4d3a" stroke-width="18" fill="none" opacity=".28" filter="url(#soft)"><path d="M590 560C600 680 590 800 580 1080M706 560C700 700 716 860 722 1080"/></g>
    <path d="M512 1064Q650 1092 790 1064L790 1130L512 1130Z" fill="url(#border)"/>
  </g>

  <!-- stole over the shoulder -->
  <path d="M676 430C704 434 742 446 760 470C764 640 756 820 762 1018L694 1026C690 850 700 640 676 430Z" fill="url(#stole)"/>
  <path d="M686 434C708 640 698 850 702 1024M752 462C756 640 748 820 754 1018" stroke="${t}" stroke-width="6" fill="none"/>
  <path d="M716 446C730 640 720 820 724 1020" stroke="#5e1230" stroke-width="4" fill="none" opacity=".6"/>
  <path d="M693 976l69-6l0 48l-68 8z" fill="url(#border)"/>
  <g stroke="${t}" stroke-width="3">${Array.from({length:12},(e,t)=>`<path d="M${697+t*5.7} 1024l${t%2?1:-1} 26"/>`).join(``)}</g>

  <!-- collar, neck, head -->
  <path d="M624 372L624 424Q650 440 678 424L678 372Z" fill="url(#skinA)"/>
  <path d="M606 418Q650 440 694 418L696 442Q650 462 604 442Z" fill="url(#coat)" stroke="${t}" stroke-width="4"/>
  <g transform="rotate(-6 650 330)">
    <ellipse cx="589" cy="334" rx="10" ry="19" fill="#c78a63"/><ellipse cx="711" cy="334" rx="10" ry="19" fill="#c78a63"/>
    <path d="M650 236C606 234 584 270 588 322C590 362 612 398 650 400C688 398 710 362 712 322C716 270 694 234 650 236Z" fill="url(#hairA)"/>
    <path d="M612 388Q650 408 688 388Q680 402 650 404Q620 402 612 388Z" fill="#b87a55"/>
    <g stroke="#7b5160" stroke-width="2.4" fill="none" opacity=".55"><path d="M612 268C602 300 604 336 616 366M630 254C618 296 620 344 634 380M652 250C644 300 646 350 652 388M676 254C682 300 676 346 668 382M694 272C700 306 694 340 684 368"/></g>
    <path d="M600 262C616 240 640 236 660 240" stroke="#ffd9a8" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>
  </g>
</g>

<!-- She -->
<g>
  <!-- outside arm -->
  <path d="M312 508C284 520 272 570 266 640L300 650C312 600 322 566 330 540Z" fill="#a02c55"/><path d="M265 622l37 9l-3 22l-36-6z" fill="url(#border)"/>
  <path d="M267 646C258 720 250 780 244 838L270 842C284 780 294 720 299 652Z" fill="url(#skinA)"/>
  <path d="M243 836q14 8 28 4q4 30-8 56q-12 12-20-2q-6-28 0-58z" fill="url(#skinA)"/>
  <g stroke-width="5" fill="none">${[790,800,810,820,830].map((e,t)=>`<path d="M${249-t} ${e}q14 7 27 2" stroke="${t%2?`#b32450`:`#f0c25e`}"/>`).join(``)}</g>

  <!-- skirt -->
  ${function(){let e=``;for(let t=0;t<13;t++){let n=t/13,r=(t+1)/13,i=e=>312+e*104,a=e=>78+e*520,o=e=>1352+Math.sin(e*Math.PI)*22,s=e=>i(e)*.36+a(e)*.64+(e-.5)*40,c=`M${i(n)} 742 C${i(n)+(n-.5)*60} 900 ${s(n)} 1130 ${a(n)} ${o(n)} Q${(a(n)+a(r))/2} ${o((n+r)/2)+13} ${a(r)} ${o(r)} C${s(r)} 1130 ${i(r)+(r-.5)*60} 900 ${i(r)} 742Z`;e+=`<path d="${c}" fill="url(#skirt${t%2})"/><path d="${c}" fill="url(#buti)" opacity=".8"/>`,e+=`<path d="M${i(r)} 742 C${i(r)+(r-.5)*60} 900 ${s(r)} 1130 ${a(r)} ${o(r)}" fill="none" stroke="#7d2546" stroke-width="3" opacity=".45"/>`}return e}()}
  <g clip-path="url(#hemClip)"><path d="M70 1300Q338 1376 612 1300L620 1356Q338 1432 58 1356Z" fill="url(#border)" transform="translate(0 -10)"/><path d="M80 1276Q338 1346 602 1276" stroke="${t}" stroke-width="4" fill="none"/></g>
  <path d="M96 1330C170 1110 280 930 318 748" stroke="#fff0d8" stroke-width="14" opacity=".5" fill="none" filter="url(#soft)"/>
  <path d="M300 730Q364 752 428 730L432 768Q364 792 296 768Z" fill="url(#border)"/>

  <!-- waist and blouse -->
  <path d="M318 640C314 680 308 710 304 738Q364 756 424 738C420 710 414 680 412 640Z" fill="url(#skinA)"/>
  <path d="M322 496C304 502 300 540 308 590C312 616 314 634 314 656Q364 672 416 656C418 634 418 616 422 590C430 540 426 502 408 496Q364 540 322 496Z" fill="#a02c55"/>
  <path d="M322 496C304 502 300 540 308 590C312 616 314 634 314 656Q364 672 416 656C418 634 418 616 422 590C430 540 426 502 408 496Q364 540 322 496Z" fill="url(#buti)" opacity=".75"/>
  <path d="M314 640Q364 656 416 640L416 660Q364 676 314 660Z" fill="url(#border)"/>
  <path d="M322 496Q364 540 408 496" stroke="${t}" stroke-width="6" fill="none"/>

  <!-- arm that holds his hand -->
  <path d="M412 508C438 522 452 566 464 626L430 640C418 604 408 566 400 540Z" fill="#a02c55"/><path d="M431 618l33-12l6 22l-35 14z" fill="url(#border)"/>
  <path d="M436 640C450 716 470 782 492 838L518 826C504 766 488 700 470 626Z" fill="url(#skinA)"/>
  <g stroke-width="5" fill="none">${[782,792,802,812,822].map((e,t)=>`<path d="M${478+t*3} ${e+6}q14 1 27 -10" stroke="${t%2?`#b32450`:`#f0c25e`}"/>`).join(``)}</g>

  <!-- neck and hair -->
  <path d="M342 428L340 492Q364 520 390 492L388 428Z" fill="url(#skinA)"/>
  <path d="M338 480Q364 502 392 480" stroke="#f0c25e" stroke-width="6" fill="none"/><path d="M336 490Q364 516 394 490" stroke="#ffe5a8" stroke-width="3" fill="none"/>
  <g transform="rotate(7 364 390)">
    <path d="M364 314C322 312 304 346 308 390C310 428 332 454 364 456C396 454 418 428 420 390C424 346 406 312 364 314Z" fill="url(#hairA)"/>
    <path d="M364 316C358 350 360 380 364 420" stroke="#8a5a62" stroke-width="2.4" fill="none" opacity=".7"/>
    <g stroke="#7b5160" stroke-width="2.2" fill="none" opacity=".5"><path d="M330 336C318 372 324 408 344 436M398 336C410 372 404 408 384 436M346 324C338 366 342 404 354 440M382 324C390 366 386 404 374 440"/></g>
    <circle cx="306" cy="414" r="7" fill="#f0c25e"/><path d="M296 434q10-22 20 0z" fill="#f0c25e"/><circle cx="306" cy="440" r="3" fill="#fff0c8"/>
    <circle cx="422" cy="414" r="7" fill="#f0c25e"/><path d="M412 434q10-22 20 0z" fill="#f0c25e"/><circle cx="422" cy="440" r="3" fill="#fff0c8"/>
  </g>
  ${r()}
  ${n([[326,436],[337,449],[351,458],[366,461],[381,457],[394,447],[403,433]],12)}
  ${n([[352,532],[378,566],[350,602],[374,640],[350,676],[370,712],[352,748]],10)}
  <path d="M344 806q14 10 28 0l6 40q-20 14-40 0z" fill="#f0c25e"/><g stroke="#f0c25e" stroke-width="3">${[340,348,356,364,372].map(e=>`<path d="M${e} 846v24"/>`).join(``)}</g>

  <!-- dupatta, from the shoulder to the ground -->
  <path d="M308 500C286 516 268 560 254 640C228 780 176 980 118 1212C150 1236 196 1244 236 1234C262 1010 292 800 322 640C330 590 334 540 330 508Z" fill="url(#veil)"/>
  <path d="M308 500C286 516 268 560 254 640C228 780 176 980 118 1212" stroke="${t}" stroke-width="9" fill="none"/><path d="M330 508C334 540 330 590 322 640C292 800 262 1010 236 1234" stroke="${t}" stroke-width="7" fill="none"/>
  <path d="M124 1186C156 1210 200 1218 239 1208L236 1240C192 1250 146 1240 114 1218Z" fill="url(#border)"/>
  <g stroke="#e8b9a4" stroke-width="3" fill="none" opacity=".7"><path d="M296 540C270 740 214 980 158 1206M312 540C292 740 246 990 200 1216"/></g>
  <g fill="#f0c25e" opacity=".85">${[[270,640],[286,720],[252,760],[262,850],[228,880],[236,970],[202,1e3],[212,1090],[172,1110],[190,1170]].map(([e,t])=>`<path d="M${e} ${t-7}l5 7l-5 7l-5-7z"/>`).join(``)}</g>
</g>

<!-- his sleeve and their hands -->
<path d="M548 466C524 484 514 540 508 640C506 710 504 768 500 826L540 834C552 766 560 700 564 632Z" fill="url(#coat)"/><path d="M548 466C524 484 514 540 508 640C506 710 504 768 500 826L540 834C552 766 560 700 564 632Z" fill="url(#jaal)"/>
<path d="M500 806l42 8l-3 26l-42-8z" fill="url(#border)"/>
<path d="M500 832q18 8 38 4q2 26-8 44q-14 20-30 14q-12-10-10-30z" fill="#b87a55"/>
<path d="M492 836q-8 18 0 38q10 18 26 12q8-8 6-20q-10-22-10-36z" fill="#d39a72"/>
<path d="M500 858q12 4 22 0M502 870q10 4 18 0" stroke="#94593c" stroke-width="2.4" fill="none"/>
</svg>`,a=[[`#b03a62`,`#8f1230`],[`#d7658a`,`#b81f3f`],[`#f1a3b4`,`#d6485a`],[`#9c2f56`,`#7a0d28`],[`#c4527a`,`#a01835`],[`#e58ea6`,`#c43a4e`],[`#7d2546`,`#5e0a20`],[`#a02c55`,`#971534`],[`#a02550`,`#b3213f`],[`#7c1a3e`,`#8a1230`],[`#b33a60`,`#c73650`]],o=`<g>
  <defs><linearGradient id="safa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2606f"/><stop offset=".5" stop-color="#b3213f"/><stop offset="1" stop-color="#7a0d28"/></linearGradient></defs>
  <path d="M690 318C712 380 722 460 716 560C714 610 700 640 706 676L664 672C662 610 672 520 662 440C658 396 650 350 640 318Z" fill="url(#safa)"/>
  <path d="M700 330C716 410 716 520 704 672M652 330C668 420 676 520 668 670" stroke="${t}" stroke-width="5" fill="none"/>
  <path d="M664 640l42 4l0 34l-42-4z" fill="url(#border)"/>
  <path d="M578 322C562 262 592 196 648 190C708 184 742 250 722 322C690 350 612 352 578 322Z" fill="url(#safa)"/>
  <g fill="none" stroke-linecap="round"><g stroke="#5e0a20" stroke-width="4" opacity=".55"><path d="M580 306C620 330 690 316 724 278M576 280C616 308 690 288 724 250M582 250C620 278 684 258 712 222M598 222C628 246 672 232 692 204"/></g>
  <g stroke="#f0c25e" stroke-width="3.4"><path d="M579 314C620 340 692 326 724 290M576 290C616 318 690 298 725 262M580 260C618 288 686 268 716 232M592 232C626 256 676 242 700 212"/></g></g>
  <path d="M716 214c16-26 34-30 40-52c10 26-2 52-26 66z" fill="#f0c25e"/><circle cx="718" cy="226" r="11" fill="#fff0c8" stroke="#c08a35" stroke-width="4"/>
</g>`,s=`<g>
  <defs><linearGradient id="sheer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8344e" stop-opacity=".9"/><stop offset=".3" stop-color="#cf2f4a" stop-opacity=".66"/><stop offset="1" stop-color="#e85a62" stop-opacity=".8"/></linearGradient></defs>
  <path d="M366 298C318 296 296 340 290 400C284 470 268 560 246 690C224 830 196 980 176 1108C262 1140 408 1142 500 1112C486 980 468 830 452 690C442 560 444 470 440 400C436 340 416 300 366 298Z" fill="url(#sheer)"/>
  <path d="M366 298C318 296 296 340 290 400C284 470 268 560 246 690C224 830 196 980 176 1108M366 298C416 300 436 340 440 400C444 470 442 560 452 690C468 830 486 980 500 1112" stroke="#f0c25e" stroke-width="10" fill="none"/>
  <path d="M170 1092C262 1126 410 1128 502 1096L506 1130C410 1162 260 1160 164 1126Z" fill="url(#border)"/>
  <g stroke="#8f1230" stroke-width="3" fill="none" opacity=".45"><path d="M330 330C316 470 286 760 236 1112M366 306C362 520 344 820 318 1130M402 330C408 520 416 820 420 1130"/></g>
  <g fill="#f6d28a">${[[318,470],[402,500],[300,600],[362,640],[420,690],[286,760],[350,800],[430,840],[258,900],[330,950],[410,980],[240,1040],[370,1070],[462,1060]].map(([e,t])=>`<path d="M${e} ${t-9}l6 9l-6 9l-6-9z"/>`).join(``)}</g>
</g>`;function c(e,t=`engagement`){let n=i(e);if(t===`engagement`)return n;for(let[e,t]of a)n=n.replaceAll(e,t);return n.replace(`<!-- She -->`,`${o}<!-- She -->`).replace(`<!-- his sleeve and their hands -->`,`${s}<!-- his sleeve and their hands -->`)}export{c as n,e as t};