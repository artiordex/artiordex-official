/*
=============================================================================
파일명: Advisors.tsx
경로: apps/src/pages/home/film/Advisors.tsx
목적: 기업 컨설팅 장면에 분석 화면을 함께 살펴보는 성인 두 명을 표현함
작성자: AI전략팀
작성일: 2026-12-26
수정일: 2026-12-26
=============================================================================
*/
import { ease, mix } from './timing';

export function Advisors({ t }: { t: number }) {
  const arrive = ease(t, 14.55, 15.35);
  const gesture = ease(t, 17.52, 18.12);
  const finish = ease(t, 19.42, 20.05);
  const gestureY = mix(226, 281, gesture);
  const consult = ease(t, 15.7, 16.15);
  const nod = ease(t, 16.65, 17.06) * (1 - ease(t, 17.13, 17.56));
  const look = mix(0, 2.5, consult) - 1.6 * nod;
  const fade = arrive * (1 - ease(t, 19.67, 20.15));

  return (
    <g opacity={fade}>
      <defs>
        <linearGradient id="advisor-jacket" x1="67" y1="236" x2="171" y2="388" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3865b7" />
          <stop offset=".53" stopColor="#1b397a" />
          <stop offset="1" stopColor="#12264e" />
        </linearGradient>
        <linearGradient
          id="advisor-jacket-light"
          x1="744"
          y1="257"
          x2="833"
          y2="397"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#6079b4" />
          <stop offset=".52" stopColor="#344b7c" />
          <stop offset="1" stopColor="#23375f" />
        </linearGradient>
        <linearGradient
          id="advisor-trousers"
          x1="94"
          y1="380"
          x2="146"
          y2="598"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#243b66" />
          <stop offset="1" stopColor="#182744" />
        </linearGradient>
        <linearGradient id="advisor-skin" x1="120" y1="151" x2="173" y2="228" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f5d4bb" />
          <stop offset="1" stopColor="#dca888" />
        </linearGradient>
        <linearGradient
          id="advisor-skin-man"
          x1="768"
          y1="158"
          x2="826"
          y2="224"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#e8c5ab" />
          <stop offset="1" stopColor="#c38d73" />
        </linearGradient>
        <linearGradient
          id="advisor-tablet"
          x1="725"
          y1="341"
          x2="780"
          y2="383"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#192d55" />
          <stop offset="1" stopColor="#101d38" />
        </linearGradient>
        <linearGradient id="advisor-folder" x1="51" y1="331" x2="86" y2="381" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4d70bb" />
          <stop offset="1" stopColor="#263f79" />
        </linearGradient>
      </defs>

      <ellipse cx="114" cy="609" rx="76" ry="12" fill="#12264e" opacity=".13" />
      <ellipse cx="795" cy="609" rx="77" ry="12" fill="#12264e" opacity=".16" />

      <g transform={`translate(${mix(-24, 0, arrive)} 0)`}>
        <g transform={`rotate(${mix(1.2, -0.5, consult)} 126 194)`}>
          <path
            d="M95 186C85 158 92 137 114 127C139 115 163 130 167 155L164 198L141 217L104 206Z"
            fill="#293249"
          />
          <path
            d="M105 152C113 137 139 134 154 146C164 155 164 178 158 194C153 211 142 220 126 216C111 212 102 198 101 180C100 168 101 158 105 152Z"
            fill="url(#advisor-skin)"
          />
          <path
            d="M95 169C90 154 96 137 110 128C126 118 148 123 159 136C164 142 166 150 165 158C152 156 142 149 136 140C127 154 112 162 96 162L99 190L90 186Z"
            fill="#20283b"
          />
          <path d="M162 170C170 171 171 183 166 189C163 192 160 192 157 190L158 172Z" fill="#d19d82" />
          <path
            d="M146 173C148 172 151 173 152 175"
            fill="none"
            stroke="#342d2c"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="149" cy="175" r="1.25" fill="#182541" />
          <path
            d="M156 181L162 183L156 186"
            fill="none"
            stroke="#bd826d"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M145 198C149 200 153 199 156 196"
            fill="none"
            stroke="#a8675e"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M113 210L112 241L143 249L148 212C138 220 124 221 113 210Z" fill="url(#advisor-skin)" />
        </g>

        <path
          d="M76 251C85 238 98 232 113 231L141 235C155 238 168 246 176 260L162 378L148 391L93 388L76 374L67 270Z"
          fill="url(#advisor-jacket)"
        />
        <path d="M112 239L127 252L145 235L157 245L144 266L137 301L124 310L112 269L96 246Z" fill="#f2ede5" />
        <path d="M111 241L126 255L138 243L143 250L134 279L126 301L116 272L107 253Z" fill="#fffdfa" />
        <path d="M106 247L122 262L111 281L96 261Z" fill="#5477bd" />
        <path d="M145 243L134 262L145 280L159 258Z" fill="#28447f" />
        <path
          d="M80 245C69 249 62 261 62 277L63 301Q67 317 82 324L96 314L91 289L100 260Q92 250 80 245Z"
          fill="#315391"
        />
        <path
          d="M65 303Q73 309 84 312L86 328Q84 336 78 340Q71 338 68 330L63 316Z"
          fill="url(#advisor-skin)"
        />
        <path
          d="M49 334L75 327Q79 326 81 331L91 372L61 383Z"
          fill="#2c4985"
          stroke="#7893c7"
          strokeWidth="1.2"
        />
        <path d="M52 338L69 334L71 344L55 348Z" fill="#7992c1" opacity=".8" />
        <path
          d="M57 355L76 350M59 363L78 358"
          fill="none"
          stroke="#a8badc"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M75 324Q84 324 89 332L92 342Q91 348 86 350L78 345Q73 342 72 336Z" fill="#e8c4a8" />
        <path
          d="M78 328Q82 331 84 335"
          fill="none"
          stroke="#c59078"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path d="M63 306L75 310L78 318L68 316Z" fill="#f1eee8" stroke="#d8e0ed" strokeWidth="1" />
        <path d="M91 382L151 382L154 402L91 403Z" fill="#192c4d" />
        <path
          d="M94 396C102 398 113 398 123 394L121 425C117 451 118 475 119 499L115 535C112 551 113 571 116 582Q106 590 92 585C91 565 91 542 89 518L91 467Z"
          fill="url(#advisor-trousers)"
        />
        <path
          d="M123 395Q138 397 151 391L157 421C151 450 149 476 152 504L150 537C150 554 155 573 160 581Q149 591 135 585C129 564 126 541 124 518L122 480Z"
          fill="#203456"
        />
        <path
          d="M97 438L119 443M128 438L150 437"
          fill="none"
          stroke="#536687"
          strokeWidth="1.4"
          opacity=".7"
        />
        <path
          d="M92 574C98 581 107 583 113 580L117 591L111 602L70 603C67 600 72 594 80 589Z"
          fill="#15243b"
        />
        <path
          d="M137 577C143 582 151 582 157 577L160 592L153 601L121 603C119 600 124 594 132 589Z"
          fill="#17253d"
        />
        <path
          d="M73 598C84 598 99 599 112 598M123 599L153 598"
          fill="none"
          stroke="#52617a"
          strokeWidth="1.4"
        />

        <g transform={`translate(0 ${mix(0, 2.6, consult)})`}>
          <path
            d={`M147 249 Q158 240 172 246 C182 ${247 + 11 * gesture} 194 ${gestureY - 4} 208 ${gestureY + 2} L214 ${gestureY + 23} Q205 ${gestureY + 32} 195 ${gestureY + 27} L165 281 Q147 273 147 249Z`}
            fill="url(#advisor-jacket)"
          />
          <g transform={`translate(0 ${gestureY})`}>
            <path
              d="M207 6 Q236 -3 264 -6 L274 -4 L275 8 Q250 13 219 23 Q207 26 204 16Z"
              fill="url(#advisor-skin)"
            />
            <path d="M203 4L213 1L219 22L209 26Z" fill="#f6f7ff" stroke="#c6d6f1" strokeWidth="1.4" />
            <path
              d="M263 -5 Q275 -13 284 -10 L309 -10 Q314 -10 312 -6 L290 -3 L302 1 Q305 4 302 6 L299 7 Q301 13 295 13 Q295 18 286 16 L264 8Z"
              fill="url(#advisor-skin)"
            />
            <path
              d="M285 1L299 6 M283 7L294 12"
              fill="none"
              stroke="#bf8c70"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>

      <g transform={`translate(${mix(21, 0, arrive)} 0)`}>
        <g transform={`rotate(${-1.1 - nod * 5.5} 793 192)`}>
          <path
            d="M772 165C773 148 792 142 808 150C824 158 828 178 821 196L811 216L782 216L770 194Z"
            fill="#302e31"
          />
          <path
            d="M779 162C790 152 810 155 817 168C823 179 819 199 809 211C800 221 784 219 776 207C767 196 768 174 779 162Z"
            fill="url(#advisor-skin-man)"
          />
          <path
            d="M769 176C765 161 774 148 787 145C804 140 820 151 825 166C814 168 803 163 798 157C793 168 782 175 769 177Z"
            fill="#29282b"
          />
          <path d="M769 177C765 179 766 187 772 190L778 188L776 179Z" fill="#bd8972" />
          <path
            d="M773 176C770 175 768 176 766 178M783 181C786 180 789 181 790 183"
            fill="none"
            stroke="#3a3030"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="780" cy="182" r="1.05" fill="#1a2639" />
          <path
            d="M771 190L765 193L772 196"
            fill="none"
            stroke="#a87363"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M789 202Q795 205 801 201"
            fill="none"
            stroke="#995d56"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path d="M787 211L790 239L818 243L813 208C805 218 797 219 787 211Z" fill="url(#advisor-skin-man)" />
        </g>

        <path
          d="M746 260C756 247 770 240 788 239L813 242C831 245 843 257 849 275L845 363Q843 377 831 385Q794 394 757 386Q746 383 740 373L738 283Z"
          fill="url(#advisor-jacket-light)"
        />
        <path d="M789 246L802 260L815 245L831 256L820 283L806 304L792 276L779 253Z" fill="#e8edf5" />
        <path d="M781 251L794 265L785 288L771 266Z" fill="#687ca4" />
        <path d="M815 249L805 267L818 285L833 263Z" fill="#40577f" />
        <path d="M753 266C744 281 747 304 751 319L769 329L779 313L770 282L779 255Z" fill="#536b9e" />
        <path d="M824 270C839 288 840 312 834 337L816 346L809 332L818 301L812 270Z" fill="#30476f" />
        <path
          d="M753 263Q744 277 748 301L751 323Q756 332 768 337L778 327L772 306L774 274Q765 264 753 263Z"
          fill="#536b9e"
        />
        <path d="M823 266Q839 282 839 306L833 327L816 339L809 331L817 303L811 272Z" fill="#30476f" />
        <path d="M744 334L785 324L793 361L751 373Z" fill="#111e3b" />
        <path
          d="M747 331L782 323L790 356L753 366Z"
          fill="url(#advisor-tablet)"
          stroke="#8195bd"
          strokeWidth="1.5"
        />
        <path
          d="M755 341L778 335M757 348L775 343"
          stroke="#62b5ff"
          strokeWidth="2.1"
          strokeLinecap="round"
          opacity=".85"
        />
        <circle cx="772" cy="352" r="2" fill="#e7f5ff" />
        <path
          d="M746 315Q750 324 759 329L768 335Q772 340 769 345Q766 348 762 345L751 340Q745 337 742 331Z"
          fill="url(#advisor-skin-man)"
        />
        <path
          d="M827 316Q821 325 812 330L795 339Q790 343 792 349Q795 354 800 351L817 344Q829 338 834 330Z"
          fill="url(#advisor-skin-man)"
        />
        <path d="M752 333Q759 333 765 337L770 341Q771 344 768 346Q765 348 761 345L754 341Z" fill="#e8c2a5" />
        <path d="M788 343Q793 340 797 343L800 350L797 356Q794 359 790 355L786 350Z" fill="#e3bc9f" />
        <path
          d="M761 334Q766 337 769 340"
          fill="none"
          stroke="#bb866e"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path d="M758 382Q793 388 831 380L832 402Q796 411 757 400Z" fill="#26385a" />
        <path d="M765 401L794 404L790 483L782 556L778 584L758 589L747 575L751 533L751 484Z" fill="#354a70" />
        <path d="M797 402L825 400L837 474L829 531L841 581L822 591L808 574L797 529L792 475Z" fill="#293e63" />
        <path
          d="M756 443L788 445M798 442L830 440"
          fill="none"
          stroke="#627695"
          strokeWidth="1.3"
          opacity=".6"
        />
        <path
          d="M758 577C764 582 773 584 780 578L784 590L778 601L742 602C739 599 744 594 751 589Z"
          fill="#151f33"
        />
        <path
          d="M822 578C828 583 837 584 842 579L848 590L845 601L810 602C808 599 814 593 819 589Z"
          fill="#152035"
        />
        <path d="M746 598L778 597M812 598L844 597" fill="none" stroke="#657087" strokeWidth="1.4" />
      </g>
    </g>
  );
}
