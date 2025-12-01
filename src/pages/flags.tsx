import React from 'react';

// United States Flag
export const UsFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 13 7" {...props}>
    <path fill="#be364b" d="M0 0h13v7H0z"/>
    <path fill="#fff" d="M0 1h13v1H0zm0 2h13v1H0zm0 2h13v1H0z"/>
    <path fill="#1a478b" d="M0 0h5v4H0z"/>
    <path fill="#fff" d="M1.5.5h2v1h-2zM.5 2.5h4v1H.5zM1.5 1.5h2v1h-2z"/>
  </svg>
);

// United Kingdom Flag
export const UkFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 60 30" {...props}>
    <clipPath id="a"><path d="M0 0h60v30H0z"/></clipPath>
    <path fill="#00247d" d="M0 0h60v30H0z"/>
    <g stroke="#fff" strokeWidth="6" clipPath="url(#a)">
      <path d="M30 0v30M0 15h60"/>
      <path stroke="#cf142b" strokeWidth="4" d="M30 0v30M0 15h60"/>
    </g>
  </svg>
);

// Canada Flag
export const CaFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 600 300" {...props}>
    <path fill="#fff" d="M0 0h600v300H0z"/>
    <path fill="#e21835" d="M0 0h150v300H0zM450 0h150v300H450z"/>
    <path d="M300 231.84c-11.41-11.41-19.16-25.17-23.23-38.35-7.73 3.99-16.14 7.54-24.97 10.36-12.72-23.77-22.68-45.71-30.82-62.58a72 72 0 0 1-5.75-27.17c-1.8-10.74 1.34-21.73 9.42-29.81s19.07-11.23 29.81-9.42c10.78 1.81 20.35 6.78 28.51 15.34l.05.05.05.05c3.2 2.92 6.07 6.13 8.65 9.57l-15.54 11.25c-8.91-4.73-19.34-6.02-28.84-3.79-7.55 1.78-14.2 6.17-19.17 12.01-4.66 5.37-7.23 11.96-7.39 18.77.17 6.81 2.74 13.4 7.39 18.77 4.97 5.84 11.62 10.23 19.17 12.01 9.5.23 19.93-1.06 28.84-3.79l15.54 11.25c-2.58 3.44-5.45 6.65-8.65 9.57l-.05.05-.05.05c-8.16 8.56-17.73 13.53-28.51 15.34-10.74 1.8-21.73-1.34-29.81-9.42s-11.23-19.07-9.42-29.81c1.8-10.74 6.78-20.31 15.34-28.47 8.56-8.16 19.07-13.06 30.13-14.86 10.74-1.8 21.73 1.34 29.81 9.42s11.23 19.07 9.42 29.81c-1.8 10.74-6.78 20.31-15.34 28.47-8.56 8.16-19.07 13.06-30.13 14.86-10.74 1.8-21.73-1.34-29.81-9.42s-11.23-19.07-9.42-29.81c1.8-10.74 6.78-20.31 15.34-28.47 8.56-8.16 19.07-13.06 30.13-14.86-10.74 1.8-21.73-1.34-29.81-9.42s-11.23-19.07-9.42-29.81c1.8-10.74 6.78-20.31 15.34-28.47 8.56-8.16 19.07-13.06 30.13-14.86z"/>
    <path fill="#fff" d="M150 0h300v300H150z"/>
    <path fill="#e21835" d="M300 231.84c-11.41-11.41-19.16-25.17-23.23-38.35-7.73 3.99-16.14 7.54-24.97 10.36-12.72-23.77-22.68-45.71-30.82-62.58a72 72 0 0 1-5.75-27.17c-1.8-10.74 1.34-21.73 9.42-29.81s19.07-11.23 29.81-9.42c10.78 1.81 20.35 6.78 28.51 15.34l.05.05.05.05c3.2 2.92 6.07 6.13 8.65 9.57l-15.54 11.25c-8.91-4.73-19.34-6.02-28.84-3.79-7.55 1.78-14.2 6.17-19.17 12.01-4.66 5.37-7.23 11.96-7.39 18.77.17 6.81 2.74 13.4 7.39 18.77 4.97 5.84 11.62 10.23 19.17 12.01 9.5.23 19.93-1.06 28.84-3.79l15.54 11.25c-2.58 3.44-5.45 6.65-8.65 9.57l-.05.05-.05.05c-8.16 8.56-17.73 13.53-28.51 15.34-10.74 1.8-21.73-1.34-29.81-9.42s-11.23-19.07-9.42-29.81c1.8-10.74 6.78-20.31 15.34-28.47 8.56-8.16 19.07-13.06 30.13-14.86 10.74-1.8 21.73 1.34 29.81 9.42s11.23 19.07 9.42 29.81c-1.8 10.74-6.78 20.31-15.34 28.47-8.56 8.16-19.07 13.06-30.13 14.86-10.74 1.8-21.73-1.34-29.81-9.42s-11.23-19.07-9.42-29.81c1.8-10.74 6.78-20.31 15.34-28.47 8.56-8.16 19.07-13.06 30.13-14.86z"/>
  </svg>
);

// Australia Flag
export const AuFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 1200 600" {...props}>
    <path fill="#00008b" d="M0 0h1200v600H0z"/>
    <path fill="#fff" d="M0 0l600 300L0 600zM0 300h1200M600 0v600"/>
    <path fill="#cf142b" d="M0 0l600 300L0 600zM0 300h1200M600 0v600"/>
    <path fill="#fff" d="M1200 600l-600-300L1200 0zM1200 300H0M600 600V0"/>
  </svg>
);

// Germany Flag
export const DeFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 500 300" {...props}>
    <path fill="#000" d="M0 0h500v100H0z"/>
    <path fill="#d00" d="M0 100h500v100H0z"/>
    <path fill="#ffce00" d="M0 200h500v100H0z"/>
  </svg>
);

// France Flag
export const FrFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#fff" d="M0 0h900v600H0z"/>
    <path fill="#002654" d="M0 0h300v600H0z"/>
    <path fill="#ed2939" d="M600 0h300v600H600z"/>
  </svg>
);

// Italy Flag
export const ItFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 600 400" {...props}>
    <path fill="#009246" d="M0 0h200v400H0z"/>
    <path fill="#fff" d="M200 0h200v400H200z"/>
    <path fill="#ce2b37" d="M400 0h200v400H400z"/>
  </svg>
);

// Spain Flag
export const EsFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 600 400" {...props}>
    <path fill="#c60b1e" d="M0 0h600v400H0z"/>
    <path fill="#ffc400" d="M0 100h600v200H0z"/>
  </svg>
);

// Netherlands Flag
export const NlFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#ae1c28" d="M0 0h900v200H0z"/>
    <path fill="#fff" d="M0 200h900v200H0z"/>
    <path fill="#21468b" d="M0 400h900v200H0z"/>
  </svg>
);

// Switzerland Flag
export const ChFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 320 320" {...props}>
    <path fill="#d52b1e" d="M0 0h320v320H0z"/>
    <path fill="#fff" d="M136 48h48v224h-48zm-88 88h224v48h-224z"/>
  </svg>
);

// Japan Flag
export const JpFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#fff" d="M0 0h900v600H0z"/>
    <circle fill="#bc002d" cx="450" cy="300" r="180"/>
  </svg>
);

// South Korea Flag
export const KrFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#fff" d="M0 0h900v600H0z"/>
    <path d="M450 300a120 120 0 0 0 0 240z" fill="#003478"/>
    <path d="M450 300a120 120 0 0 1 0 240z" fill="#c60c30"/>
    <path fill="#fff" d="M450 300a120 120 0 0 1 0-240z"/>
    <path fill="#fff" d="M450 300a120 120 0 0 0 0-240z"/>
  </svg>
);

// China Flag
export const CnFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#ee1c2e" d="M0 0h900v600H0z"/>
    <path fill="#ff0" d="M250 150l-28.75 88.6 93.18-67.65-93.18-67.65L250 150z"/>
  </svg>
);

// New Zealand Flag
export const NzFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 2000 1000" {...props}>
    <path fill="#00247d" d="M0 0h2000v1000H0z"/>
    <path fill="#fff" d="M0 0l1000 500L0 1000zM0 500h2000M1000 0v1000"/>
    <path fill="#cf142b" d="M0 0l1000 500L0 1000zM0 500h2000M1000 0v1000"/>
    <path fill="#fff" d="M2000 1000l-1000-500L2000 0zM2000 500H0M1000 1000V0"/>
  </svg>
);

// Singapore Flag
export const SgFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 600 400" {...props}>
    <path fill="#ef3340" d="M0 0h600v200H0z"/>
    <path fill="#fff" d="M0 200h600v200H0z"/>
    <path fill="#fff" d="M600 200H0"/>
    <circle fill="#fff" cx="200" cy="100" r="60"/>
    <path fill="#ef3340" d="M200 100c0-10-10-10-10-20h-10v-10h-10v-10h-10v-10h-10v-10h-10v-10h-10v-10h-10v-10z"/>
  </svg>
);

// Malaysia Flag
export const MyFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 1200 600" {...props}>
    <path fill="#c60c30" d="M0 0h1200v600H0z"/>
    <path fill="#fff" d="M0 0h1200v50H0zm0 100h1200v50H0zm0 200h1200v50H0zm0 100h1200v50H0zm0 200h1200v50H0z"/>
    <path fill="#00008b" d="M0 0h600v350H0z"/>
    <circle fill="#fff" cx="300" cy="175" r="125"/>
  </svg>
);

// Thailand Flag
export const ThFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#a51931" d="M0 0h900v600H0z"/>
    <path fill="#fff" d="M0 100h900v400H0z"/>
    <path fill="#00247d" d="M0 200h900v200H0z"/>
  </svg>
);

// Turkey Flag
export const TrFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#e30a17" d="M0 0h900v600H0z"/>
    <circle fill="#fff" cx="300" cy="300" r="180"/>
    <path fill="#e30a17" d="M350 300a180 180 0 0 0 0 360z"/>
    <path fill="#fff" d="M400 300a180 180 0 0 0 0-360z"/>
  </svg>
);

// United Arab Emirates Flag
export const AeFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 600 300" {...props}>
    <path fill="#007329" d="M0 0h600v100H0z"/>
    <path fill="#fff" d="M0 100h600v100H0z"/>
    <path fill="#000" d="M0 200h600v100H0z"/>
    <path fill="#c90000" d="M0 0h150v300H0z"/>
  </svg>
);

// Saudi Arabia Flag
export const SaFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#006c35" d="M0 0h900v600H0z"/>
    <path fill="#fff" d="M450 300a200 200 0 0 0 0 400z"/>
  </svg>
);

// Norway Flag
export const NoFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 2200 1600" {...props}>
    <path fill="#ef3340" d="M0 0h2200v1600H0z"/>
    <path fill="#fff" d="M0 600h2200v400H0zM600 0v1600h400V0z"/>
    <path fill="#002868" d="M0 700h2200v200H0zM700 0v1600h200V0z"/>
  </svg>
);

// Sweden Flag
export const SeFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 1000 600" {...props}>
    <path fill="#006aa7" d="M0 0h1000v600H0z"/>
    <path fill="#ffc400" d="M0 250h1000v100H0zM350 0v600h100V0z"/>
  </svg>
);

// Denmark Flag
export const DkFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 370 280" {...props}>
    <path fill="#c60c30" d="M0 0h370v280H0z"/>
    <path fill="#fff" d="M0 120h370v40H0zM120 0v280h40V0z"/>
  </svg>
);

// Belgium Flag
export const BeFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#000" d="M0 0h300v600H0z"/>
    <path fill="#f3da00" d="M300 0h300v600H300z"/>
    <path fill="#fd5013" d="M600 0h300v600H600z"/>
  </svg>
);

// Austria Flag
export const AtFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#ef3340" d="M0 0h900v200H0zM0 400h900v200H0z"/>
    <path fill="#fff" d="M0 200h900v200H0z"/>
  </svg>
);

// Poland Flag
export const PlFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 1000 600" {...props}>
    <path fill="#fff" d="M0 0h1000v300H0z"/>
    <path fill="#dc143c" d="M0 300h1000v300H0z"/>
  </svg>
);

// Czech Republic Flag
export const CzFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#fff" d="M0 0h900v300H0z"/>
    <path fill="#d7141a" d="M0 300h900v300H0z"/>
    <path fill="#11457a" d="M0 0l450 300L0 600z"/>
  </svg>
);

// Hungary Flag
export const HuFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#d30000" d="M0 0h900v200H0z"/>
    <path fill="#fff" d="M0 200h900v200H0z"/>
    <path fill="#008000" d="M0 400h900v200H0z"/>
  </svg>
);

// Greece Flag
export const GrFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#003580" d="M0 0h900v600H0z"/>
    <path fill="#fff" d="M0 66.67h900v66.66H0zM0 200h900v66.66H0zM0 333.33h900v66.66H0zM0 466.67h900v66.66H0zM0 0h333.33v333.33H0z"/>
    <path fill="#003580" d="M0 0h333.33v333.33H0z"/>
    <path fill="#fff" d="M0 133.33h333.33v66.66H0zM133.33 0h66.66v333.33h-66.66z"/>
  </svg>
);

// Portugal Flag
export const PtFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#006600" d="M0 0h360v600H0z"/>
    <path fill="#ff0000" d="M360 0h540v600H360z"/>
    <path fill="#ffc400" d="M360 300a60 60 0 0 0-120 0 60 60 0 0 0 120 0z"/>
  </svg>
);

// Russia Flag
export const RuFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#fff" d="M0 0h900v200H0z"/>
    <path fill="#0039a6" d="M0 200h900v200H0z"/>
    <path fill="#d52b1e" d="M0 400h900v200H0z"/>
  </svg>
);

// Brazil Flag
export const BrFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#009246" d="M0 0h900v600H0z"/>
    <path fill="#ffc400" d="M450 300a220 220 0 0 0 0-440z"/>
  </svg>
);

// Mexico Flag
export const MxFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#006847" d="M0 0h300v600H0z"/>
    <path fill="#fff" d="M300 0h300v600H300z"/>
    <path fill="#ce1126" d="M600 0h300v600H600z"/>
    <path fill="#fff" d="M450 300a120 120 0 0 0 0-240z"/>
  </svg>
);

// Argentina Flag
export const ArFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#75aad8" d="M0 0h900v200H0z"/>
    <path fill="#fff" d="M0 200h900v200H0z"/>
    <path fill="#75aad8" d="M0 400h900v200H0z"/>
    <circle fill="#f8c42c" cx="450" cy="300" r="80"/>
  </svg>
);

// Azerbaijan Flag
export const AzFlag = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 900 600" {...props}>
    <path fill="#0094bc" d="M0 0h900v200H0z"/>
    <path fill="#e20011" d="M0 200h900v200H0z"/>
    <path fill="#00af66" d="M0 400h900v200H0z"/>
    <path fill="#fff" d="M450 300l40 60-40-20-40 20z"/>
    <circle fill="#fff" cx="450" cy="300" r="15"/>
  </svg>
);