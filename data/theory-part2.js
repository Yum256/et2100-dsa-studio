// Sổ tay Lý thuyết hiểu bản chất — Phần 2 (Chuyên đề 6 → 9)
window.DSA_THEORY_DEEP = window.DSA_THEORY_DEEP || {};

const SVG_HEAP_SIFT = `
<div class="svg-box">
<svg viewBox="0 0 660 226" width="660" height="226" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Left: Sift-Down (heapify) -->
  <text x="160" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Vun xuống — heapify() khi Build-Heap</text>
  <!-- Before -->
  <g stroke="#94a3b8" stroke-width="1.6">
    <line x1="74" y1="54" x2="40" y2="102"/><line x1="74" y1="54" x2="108" y2="102"/>
    <line x1="40" y1="102" x2="22" y2="152"/><line x1="40" y1="102" x2="58" y2="152"/>
  </g>
  <circle cx="74" cy="54" r="14" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
  <circle cx="40" cy="102" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
  <circle cx="108" cy="102" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <circle cx="22" cy="152" r="13" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
  <circle cx="58" cy="152" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="74" y="54" fill="#b91c1c">20</text><text x="40" y="102" fill="#b45309">89</text><text x="108" y="102">76</text>
    <text x="22" y="152">69</text><text x="58" y="152">25</text>
  </g>
  <!-- Curved arrow down -->
  <path d="M 59 60 Q 44 68 44 85" fill="none" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="3 2"/>

  <line x1="130" y1="102" x2="156" y2="102" stroke="#0f766e" stroke-width="2"/>
  <polygon points="161,102 153,98 153,106" fill="#0f766e"/>
  <text x="144" y="90" font-size="8.5" font-weight="700" fill="#0f766e" text-anchor="middle">Đổi con</text>
  <text x="144" y="117" font-size="8.5" font-weight="700" fill="#0f766e" text-anchor="middle">LỚN hơn</text>

  <!-- After -->
  <g stroke="#0f766e" stroke-width="1.7">
    <line x1="238" y1="54" x2="204" y2="102"/><line x1="238" y1="54" x2="272" y2="102"/>
    <line x1="204" y1="102" x2="186" y2="152"/><line x1="204" y1="102" x2="222" y2="152"/>
  </g>
  <circle cx="238" cy="54" r="14" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/>
  <circle cx="204" cy="102" r="14" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/>
  <circle cx="272" cy="102" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <circle cx="186" cy="152" r="13" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.8"/>
  <circle cx="222" cy="152" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="238" y="54">89</text><text x="204" y="102">69</text><text x="272" y="102">76</text>
    <text x="186" y="152" fill="#b91c1c">20</text><text x="222" y="152">25</text>
  </g>
  <text x="160" y="186" font-size="10" fill="#475569" text-anchor="middle">20 tụt xuống: đổi 89 (con lớn hơn 76) → đổi tiếp 69</text>
  <text x="160" y="202" font-size="10" font-weight="700" fill="#4338ca" text-anchor="middle">Build-Heap gọi từ i = ⌊n/2⌋ ngược về 1!</text>

  <line x1="326" y1="14" x2="326" y2="212" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Sift-Up (Insert 95) -->
  <text x="494" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Đẩy lên — Sift-Up khi chèn phần tử 95</text>
  <!-- Before insert at leaf -->
  <g stroke="#94a3b8" stroke-width="1.6">
    <line x1="414" y1="54" x2="380" y2="102"/><line x1="414" y1="54" x2="448" y2="102"/>
    <line x1="380" y1="102" x2="362" y2="152"/><line x1="380" y1="102" x2="398" y2="152"/>
    <line x1="448" y1="102" x2="432" y2="152"/>
  </g>
  <circle cx="414" cy="54" r="14" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
  <circle cx="380" cy="102" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <circle cx="448" cy="102" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
  <circle cx="362" cy="152" r="12.5" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <circle cx="398" cy="152" r="12.5" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <circle cx="432" cy="152" r="14" fill="#0f766e" stroke="#0f766e" stroke-width="2"/>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="414" y="54">89</text><text x="380" y="102">69</text><text x="448" y="102">76</text>
    <text x="362" y="152">20</text><text x="398" y="152">25</text><text x="432" y="152" fill="#ffffff">95</text>
  </g>

  <line x1="472" y1="102" x2="498" y2="102" stroke="#0f766e" stroke-width="2"/>
  <polygon points="503,102 495,98 495,106" fill="#0f766e"/>
  <text x="486" y="90" font-size="8.5" font-weight="700" fill="#0f766e" text-anchor="middle">95 &gt; 76</text>
  <text x="486" y="117" font-size="8.5" font-weight="700" fill="#0f766e" text-anchor="middle">95 &gt; 89</text>

  <!-- After sift-up -->
  <g stroke="#0f766e" stroke-width="1.7">
    <line x1="578" y1="54" x2="544" y2="102"/><line x1="578" y1="54" x2="612" y2="102"/>
    <line x1="544" y1="102" x2="526" y2="152"/><line x1="544" y1="102" x2="562" y2="152"/>
    <line x1="612" y1="102" x2="596" y2="152"/>
  </g>
  <circle cx="578" cy="54" r="14" fill="#0f766e" stroke="#0f766e" stroke-width="2"/>
  <circle cx="544" cy="102" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <circle cx="612" cy="102" r="14" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/>
  <circle cx="526" cy="152" r="12.5" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <circle cx="562" cy="152" r="12.5" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <circle cx="596" cy="152" r="13" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.6"/>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="578" y="54" fill="#ffffff">95</text><text x="544" y="102">69</text><text x="612" y="102">89</text>
    <text x="526" y="152">20</text><text x="562" y="152">25</text><text x="596" y="152">76</text>
  </g>
  <text x="494" y="186" font-size="10" fill="#475569" text-anchor="middle">Gắn 95 vào cuối mảng → so với cha, trồi thẳng lên đỉnh!</text>
  <text x="494" y="202" font-size="10" font-weight="700" fill="#0f766e" text-anchor="middle">Mỗi lần chèn tối đa O(log n) bước đổi với cha!</text>
</svg>
</div>`;

const SVG_PARTITION_ET2100 = `
<div class="svg-box">
<svg viewBox="0 0 680 238" width="680" height="238" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <text x="340" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Minh họa chạy tay Partition Sort (chốt đầu) chuẩn ET2100: [76, 69, 78, 62, 25, 89]</text>

  <!-- Step 1 -->
  <text x="16" y="55" font-size="11" font-weight="800" fill="#334155">Bước 1:</text>
  <text x="16" y="69" font-size="9.5" fill="#64748b">i tìm &gt;76</text>
  <text x="16" y="81" font-size="9.5" fill="#64748b">j tìm ≤76</text>
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="12" font-weight="700" text-anchor="middle">
    <rect x="92" y="40" width="54" height="32" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <text x="119" y="60" fill="#b45309">76</text>
    <rect x="154" y="40" width="54" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="181" y="60" fill="#0f172a">69</text>
    <rect x="216" y="40" width="54" height="32" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.8"/>
    <text x="243" y="60" fill="#b91c1c">78</text>
    <rect x="278" y="40" width="54" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="305" y="60" fill="#0f172a">62</text>
    <rect x="340" y="40" width="54" height="32" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.8"/>
    <text x="367" y="60" fill="#b91c1c">25</text>
    <rect x="402" y="40" width="54" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="429" y="60" fill="#0f172a">89</text>
  </g>
  <text x="119" y="35" font-size="9.5" font-weight="800" fill="#b45309" text-anchor="middle">pivot</text>
  <text x="243" y="85" font-size="10" font-weight="800" fill="#b91c1c" text-anchor="middle">i dừng</text>
  <text x="367" y="85" font-size="10" font-weight="800" fill="#b91c1c" text-anchor="middle">j dừng</text>
  <path d="M 243 38 Q 305 22 367 38" fill="none" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="3 2"/>
  <text x="476" y="59" font-size="10.5" font-weight="700" fill="#b91c1c">i &lt; j → Đổi 78 ↔ 25</text>

  <!-- Step 2 -->
  <text x="16" y="125" font-size="11" font-weight="800" fill="#334155">Bước 2:</text>
  <text x="16" y="139" font-size="9.5" fill="#64748b">Quét tiếp</text>
  <text x="16" y="151" font-size="9.5" fill="#0f766e" font-weight="700">i &gt; j (cắt!)</text>
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="12" font-weight="700" text-anchor="middle">
    <rect x="92" y="110" width="54" height="32" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <text x="119" y="130" fill="#b45309">76</text>
    <rect x="154" y="110" width="54" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="181" y="130" fill="#0f172a">69</text>
    <rect x="216" y="110" width="54" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="243" y="130" fill="#0f172a">25</text>
    <rect x="278" y="110" width="54" height="32" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
    <text x="305" y="130" fill="#0f766e">62</text>
    <rect x="340" y="110" width="54" height="32" rx="6" fill="#eef2ff" stroke="#4338ca" stroke-width="1.6"/>
    <text x="367" y="130" fill="#4338ca">78</text>
    <rect x="402" y="110" width="54" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="429" y="130" fill="#0f172a">89</text>
  </g>
  <text x="305" y="155" font-size="10" font-weight="800" fill="#0f766e" text-anchor="middle">j dừng</text>
  <text x="367" y="155" font-size="10" font-weight="800" fill="#4338ca" text-anchor="middle">i dừng</text>
  <path d="M 119 108 Q 212 88 305 108" fill="none" stroke="#0f766e" stroke-width="1.8"/>
  <text x="476" y="129" font-size="10.5" font-weight="700" fill="#0f766e">i &gt; j → Đổi chốt 76 ↔ a[j]=62</text>

  <!-- Step 3: Result -->
  <text x="16" y="196" font-size="11" font-weight="800" fill="#0f766e">Kết quả:</text>
  <text x="16" y="210" font-size="9.5" fill="#475569">Chốt cố định</text>
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="12" font-weight="700" text-anchor="middle">
    <rect x="92" y="178" width="54" height="32" rx="6" fill="#f0fdfa" stroke="#5eead4"/>
    <text x="119" y="198" fill="#0f766e">62</text>
    <rect x="154" y="178" width="54" height="32" rx="6" fill="#f0fdfa" stroke="#5eead4"/>
    <text x="181" y="198" fill="#0f766e">69</text>
    <rect x="216" y="178" width="54" height="32" rx="6" fill="#f0fdfa" stroke="#5eead4"/>
    <text x="243" y="198" fill="#0f766e">25</text>

    <rect x="278" y="178" width="54" height="32" rx="6" fill="#4338ca" stroke="#3730a3" stroke-width="2"/>
    <text x="305" y="198" fill="#ffffff">76</text>

    <rect x="340" y="178" width="54" height="32" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="367" y="198" fill="#b45309">78</text>
    <rect x="402" y="178" width="54" height="32" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="429" y="198" fill="#b45309">89</text>
  </g>
  <text x="181" y="226" font-size="10" font-weight="700" fill="#0f766e" text-anchor="middle">← Toàn bộ ≤ 76 →</text>
  <text x="305" y="226" font-size="10" font-weight="800" fill="#4338ca" text-anchor="middle">Đúng chỗ!</text>
  <text x="398" y="226" font-size="10" font-weight="700" fill="#b45309" text-anchor="middle">← Toàn bộ ≥ 76 →</text>
  <text x="476" y="198" font-size="10.5" font-weight="700" fill="#4338ca">Đệ quy tiếp 2 nửa trái &amp; phải!</text>
</svg>
</div>`;

const SVG_MERGE_SORT = `
<div class="svg-box">
<svg viewBox="0 0 660 226" width="660" height="226" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <text x="275" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Merge Sort: Chia đôi liên tục (đỏ) → Trộn 2 dãy đã sắp (xanh)</text>

  <!-- Level 0: Root array -->
  <rect x="195" y="30" width="160" height="26" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="275" y="47" font-family="'Roboto Mono', Consolas, monospace" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">[ 38, 27, 43, 10 ]</text>

  <!-- Split lines L0->L1 -->
  <g stroke="#b91c1c" stroke-width="1.5">
    <line x1="235" y1="56" x2="155" y2="76"/><line x1="315" y1="56" x2="395" y2="76"/>
  </g>
  <rect x="105" y="76" width="100" height="24" rx="5" fill="#fef3c7" stroke="#b45309"/>
  <text x="155" y="92" font-family="'Roboto Mono', Consolas, monospace" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">[ 38, 27 ]</text>
  <rect x="345" y="76" width="100" height="24" rx="5" fill="#fef3c7" stroke="#b45309"/>
  <text x="395" y="92" font-family="'Roboto Mono', Consolas, monospace" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">[ 43, 10 ]</text>

  <!-- Split lines L1->L2 -->
  <g stroke="#b45309" stroke-width="1.4">
    <line x1="130" y1="100" x2="90" y2="116"/><line x1="180" y1="100" x2="220" y2="116"/>
    <line x1="370" y1="100" x2="330" y2="116"/><line x1="420" y1="100" x2="460" y2="116"/>
  </g>
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="11" font-weight="700" text-anchor="middle">
    <rect x="65" y="116" width="50" height="22" rx="5" fill="#eef2ff" stroke="#4338ca"/>
    <text x="90" y="131" fill="#4338ca">38</text>
    <rect x="195" y="116" width="50" height="22" rx="5" fill="#eef2ff" stroke="#4338ca"/>
    <text x="220" y="131" fill="#4338ca">27</text>
    <rect x="305" y="116" width="50" height="22" rx="5" fill="#eef2ff" stroke="#4338ca"/>
    <text x="330" y="131" fill="#4338ca">43</text>
    <rect x="435" y="116" width="50" height="22" rx="5" fill="#eef2ff" stroke="#4338ca"/>
    <text x="460" y="131" fill="#4338ca">10</text>
  </g>

  <!-- Merge lines L2->L3 -->
  <g stroke="#0f766e" stroke-width="1.5">
    <line x1="90" y1="138" x2="130" y2="156"/><line x1="220" y1="138" x2="180" y2="156"/>
    <line x1="330" y1="138" x2="370" y2="156"/><line x1="460" y1="138" x2="420" y2="156"/>
  </g>
  <rect x="105" y="156" width="100" height="24" rx="5" fill="#ccfbf1" stroke="#0f766e"/>
  <text x="155" y="172" font-family="'Roboto Mono', Consolas, monospace" font-size="11" font-weight="700" fill="#0f766e" text-anchor="middle">[ 27, 38 ]</text>
  <rect x="345" y="156" width="100" height="24" rx="5" fill="#ccfbf1" stroke="#0f766e"/>
  <text x="395" y="172" font-family="'Roboto Mono', Consolas, monospace" font-size="11" font-weight="700" fill="#0f766e" text-anchor="middle">[ 10, 43 ]</text>

  <!-- Merge lines L3->Final -->
  <g stroke="#0f766e" stroke-width="1.8">
    <line x1="155" y1="180" x2="235" y2="196"/><line x1="395" y1="180" x2="315" y2="196"/>
  </g>
  <rect x="190" y="196" width="170" height="26" rx="6" fill="#0f766e"/>
  <text x="275" y="213" font-family="'Roboto Mono', Consolas, monospace" font-size="11.5" font-weight="700" fill="#ffffff" text-anchor="middle">[ 10, 27, 38, 43 ]</text>

  <!-- Right explanation card -->
  <rect x="502" y="34" width="146" height="176" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="575" y="54" font-size="11" font-weight="800" fill="#4338ca" text-anchor="middle">Độ phức tạp cố định</text>
  <text x="575" y="76" font-size="10.5" fill="#334155" text-anchor="middle">• Số tầng chia đôi:</text>
  <text x="575" y="92" font-family="'Roboto Mono', Consolas, monospace" font-size="11" font-weight="700" fill="#4338ca" text-anchor="middle">log<tspan baseline-shift="sub" font-size="8">2</tspan>(n) tầng</text>
  <text x="575" y="116" font-size="10.5" fill="#334155" text-anchor="middle">• Công trộn mỗi tầng:</text>
  <text x="575" y="132" font-family="'Roboto Mono', Consolas, monospace" font-size="11" font-weight="700" fill="#0f766e" text-anchor="middle">O(n)</text>
  <line x1="518" y1="146" x2="632" y2="146" stroke="#cbd5e1"/>
  <text x="575" y="166" font-size="11" font-weight="800" fill="#0f766e" text-anchor="middle">Tổng: O(n log n)</text>
  <text x="575" y="184" font-size="9.5" fill="#475569" text-anchor="middle">Bộ nhớ phụ: O(n)</text>
  <text x="575" y="199" font-size="9.5" font-weight="700" fill="#15803d" text-anchor="middle">Luôn ỔN ĐỊNH!</text>
</svg>
</div>`;

const SVG_HASH_COLLISION = `
<div class="svg-box">
<svg viewBox="0 0 660 236" width="660" height="236" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Left: Separate Chaining (k mod 4) -->
  <text x="155" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">1. Nối kết trực tiếp — H(k) = k mod 4</text>
  <text x="155" y="34" font-size="10" fill="#64748b" text-anchor="middle">K = {30, 20, 11, 9, 3, 60}</text>

  <g font-family="'Roboto Mono', Consolas, monospace" font-size="11" font-weight="700">
    <!-- Bucket 0 -->
    <rect x="22" y="48" width="44" height="32" rx="5" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
    <text x="44" y="68" fill="#4338ca" text-anchor="middle">0</text>
    <line x1="66" y1="64" x2="96" y2="64" stroke="#4338ca" stroke-width="1.7"/>
    <polygon points="100,64 93,60 93,68" fill="#4338ca"/>
    <rect x="102" y="51" width="46" height="26" rx="5" fill="#ffffff" stroke="#4338ca"/>
    <text x="125" y="68" fill="#0f172a" text-anchor="middle">20</text>
    <line x1="148" y1="64" x2="178" y2="64" stroke="#b45309" stroke-width="1.7"/>
    <polygon points="182,64 175,60 175,68" fill="#b45309"/>
    <rect x="184" y="51" width="46" height="26" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <text x="207" y="68" fill="#b45309" text-anchor="middle">60</text>
    <text x="240" y="68" font-family="Inter, sans-serif" font-size="9.5" fill="#b45309">đụng 20!</text>

    <!-- Bucket 1 -->
    <rect x="22" y="88" width="44" height="32" rx="5" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
    <text x="44" y="108" fill="#4338ca" text-anchor="middle">1</text>
    <line x1="66" y1="104" x2="96" y2="104" stroke="#4338ca" stroke-width="1.7"/>
    <polygon points="100,104 93,100 93,108" fill="#4338ca"/>
    <rect x="102" y="91" width="46" height="26" rx="5" fill="#ffffff" stroke="#4338ca"/>
    <text x="125" y="108" fill="#0f172a" text-anchor="middle">9</text>

    <!-- Bucket 2 -->
    <rect x="22" y="128" width="44" height="32" rx="5" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
    <text x="44" y="148" fill="#4338ca" text-anchor="middle">2</text>
    <line x1="66" y1="144" x2="96" y2="144" stroke="#4338ca" stroke-width="1.7"/>
    <polygon points="100,144 93,140 93,148" fill="#4338ca"/>
    <rect x="102" y="131" width="46" height="26" rx="5" fill="#ffffff" stroke="#4338ca"/>
    <text x="125" y="148" fill="#0f172a" text-anchor="middle">30</text>

    <!-- Bucket 3 -->
    <rect x="22" y="168" width="44" height="32" rx="5" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
    <text x="44" y="188" fill="#4338ca" text-anchor="middle">3</text>
    <line x1="66" y1="184" x2="96" y2="184" stroke="#4338ca" stroke-width="1.7"/>
    <polygon points="100,184 93,180 93,188" fill="#4338ca"/>
    <rect x="102" y="171" width="46" height="26" rx="5" fill="#ffffff" stroke="#4338ca"/>
    <text x="125" y="188" fill="#0f172a" text-anchor="middle">11</text>
    <line x1="148" y1="184" x2="178" y2="184" stroke="#b45309" stroke-width="1.7"/>
    <polygon points="182,184 175,180 175,188" fill="#b45309"/>
    <rect x="184" y="171" width="46" height="26" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <text x="207" y="188" fill="#b45309" text-anchor="middle">3</text>
    <text x="240" y="188" font-family="Inter, sans-serif" font-size="9.5" fill="#b45309">đụng 11!</text>
  </g>
  <text x="155" y="222" font-size="10" fill="#475569" text-anchor="middle">Mỗi ô là 1 DSLK → Không lo đầy bảng!</text>

  <line x1="308" y1="14" x2="308" y2="224" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Linear Probing (k mod 7) -->
  <text x="484" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">2. Dò tuyến tính — H(k) = k mod 7</text>
  <text x="484" y="34" font-size="10" fill="#64748b" text-anchor="middle">Đụng thì dò ô kế tiếp (H(k) + i) % 7</text>

  <!-- 7 horizontal array cells -->
  <g font-family="'Roboto Mono', Consolas, monospace" text-anchor="middle">
    <!-- Indices -->
    <g font-size="10" fill="#64748b" font-weight="700">
      <text x="350" y="62">[0]</text><text x="394" y="62">[1]</text><text x="438" y="62">[2]</text>
      <text x="482" y="62">[3]</text><text x="526" y="62">[4]</text><text x="570" y="62">[5]</text>
      <text x="614" y="62">[6]</text>
    </g>
    <!-- Cells -->
    <rect x="330" y="70" width="40" height="36" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.8"/>
    <text x="350" y="93" font-size="12" font-weight="800" fill="#b91c1c">60</text>
    <rect x="374" y="70" width="40" height="36" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="3 2"/>
    <text x="394" y="93" font-size="12" fill="#94a3b8">—</text>
    <rect x="418" y="70" width="40" height="36" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.5"/>
    <text x="438" y="93" font-size="12" font-weight="700" fill="#0f766e">30</text>
    <rect x="462" y="70" width="40" height="36" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <text x="482" y="93" font-size="12" font-weight="700" fill="#b45309">9</text>
    <rect x="506" y="70" width="40" height="36" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.5"/>
    <text x="526" y="93" font-size="12" font-weight="700" fill="#0f766e">11</text>
    <rect x="550" y="70" width="40" height="36" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <text x="570" y="93" font-size="12" font-weight="700" fill="#b45309">3</text>
    <rect x="594" y="70" width="40" height="36" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.5"/>
    <text x="614" y="93" font-size="12" font-weight="700" fill="#0f766e">20</text>
  </g>

  <!-- Curved collision probe traces -->
  <path d="M 438 110 Q 460 126 480 110" fill="none" stroke="#b45309" stroke-width="1.6"/>
  <path d="M 482 112 Q 526 138 568 110" fill="none" stroke="#b45309" stroke-width="1.6" stroke-dasharray="3 2"/>
  <path d="M 526 112 L 526 154 L 350 154 L 350 112" fill="none" stroke="#b91c1c" stroke-width="1.7" stroke-linejoin="round"/>
  <polygon points="350,107 346,115 354,115" fill="#b91c1c"/>

  <!-- Step legend -->
  <g font-size="9.8" fill="#334155">
    <text x="330" y="182"><tspan font-weight="700" fill="#b45309">• 9 mod 7 = 2</tspan> (đụng 30) → trượt sang ô [3]</text>
    <text x="330" y="198"><tspan font-weight="700" fill="#b45309">• 3 mod 7 = 3</tspan> (đụng 9, 11) → trượt sang ô [5]</text>
    <text x="330" y="214"><tspan font-weight="700" fill="#b91c1c">• 60 mod 7 = 4</tspan> (đụng 4,5,6) → vòng %7 về ô [0]!</text>
  </g>
</svg>
</div>`;

const SVG_MST_KRUSKAL_PRIM = `
<div class="svg-box">
<svg viewBox="0 0 660 226" width="660" height="226" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Left: Kruskal -->
  <text x="160" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Kruskal — Xếp cạnh rẻ → đắt, tránh chu trình</text>
  <!-- Rejected cycle edges (dashed red) -->
  <line x1="65" y1="62" x2="180" y2="146" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="4 3"/>
  <line x1="150" y1="54" x2="180" y2="146" stroke="#b91c1c" stroke-width="1.5" stroke-dasharray="4 3"/>
  <!-- Chosen MST edges (bold teal) -->
  <g stroke="#0f766e" stroke-width="2.8">
    <line x1="65" y1="62" x2="150" y2="54"/>
    <line x1="150" y1="54" x2="230" y2="72"/>
    <line x1="230" y1="72" x2="180" y2="146"/>
    <line x1="180" y1="146" x2="268" y2="150"/>
  </g>
  <!-- Edge weights -->
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="10" font-weight="800" text-anchor="middle">
    <rect x="96" y="42" width="22" height="15" rx="3" fill="#ccfbf1"/><text x="107" y="53" fill="#0f766e">2</text>
    <rect x="180" y="46" width="22" height="15" rx="3" fill="#ccfbf1"/><text x="191" y="57" fill="#0f766e">1</text>
    <rect x="204" y="102" width="22" height="15" rx="3" fill="#ccfbf1"/><text x="215" y="113" fill="#0f766e">3</text>
    <rect x="216" y="138" width="22" height="15" rx="3" fill="#ccfbf1"/><text x="227" y="149" fill="#0f766e">2</text>
    <rect x="100" y="96" width="28" height="15" rx="3" fill="#fee2e2"/><text x="114" y="107" fill="#b91c1c">4 (×)</text>
    <rect x="150" y="90" width="28" height="15" rx="3" fill="#fee2e2"/><text x="164" y="101" fill="#b91c1c">5 (×)</text>
  </g>
  <!-- Nodes -->
  <g stroke="#0f766e" stroke-width="1.8" fill="#ffffff">
    <circle cx="65" cy="62" r="13"/><circle cx="150" cy="54" r="13"/><circle cx="230" cy="72" r="13"/>
    <circle cx="180" cy="146" r="13"/><circle cx="268" cy="150" r="13"/>
  </g>
  <g font-size="11" font-weight="800" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="65" y="62">A</text><text x="150" y="54">B</text><text x="230" y="72">C</text>
    <text x="180" y="146">D</text><text x="268" y="150">E</text>
  </g>
  <text x="160" y="186" font-size="10" font-weight="700" fill="#0f766e" text-anchor="middle">Nhặt: B-C(1) → A-B(2) → D-E(2) → C-D(3) = 8</text>
  <text x="160" y="202" font-size="10" fill="#b91c1c" text-anchor="middle">Bỏ A-D(4), B-D(5) vì tạo chu trình • Đủ n-1 = 4 cạnh!</text>

  <line x1="326" y1="14" x2="326" y2="212" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Prim -->
  <text x="494" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Prim — Loang từ 1 đỉnh (A), chọn cầu rẻ nhất</text>
  <!-- Shaded cut region around A, B, C -->
  <ellipse cx="482" cy="62" rx="108" ry="30" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="394" y="42" font-size="9" font-weight="800" fill="#4338ca">Vùng đã phủ {A,B,C}</text>

  <!-- Edges -->
  <g stroke="#cbd5e1" stroke-width="1.6">
    <line x1="400" y1="64" x2="514" y2="146"/>
    <line x1="484" y1="56" x2="514" y2="146"/>
    <line x1="514" y1="146" x2="602" y2="150"/>
  </g>
  <g stroke="#4338ca" stroke-width="2.6">
    <line x1="400" y1="64" x2="484" y2="56"/>
    <line x1="484" y1="56" x2="564" y2="72"/>
  </g>
  <!-- Highlighted cheapest cut edge C-D(3) -->
  <line x1="564" y1="72" x2="514" y2="146" stroke="#b45309" stroke-width="3"/>

  <!-- Weights -->
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="10" font-weight="800" text-anchor="middle">
    <rect x="431" y="44" width="22" height="15" rx="3" fill="#ffffff"/><text x="442" y="55" fill="#4338ca">2</text>
    <rect x="515" y="48" width="22" height="15" rx="3" fill="#ffffff"/><text x="526" y="59" fill="#4338ca">1</text>
    <rect x="442" y="98" width="22" height="15" rx="3" fill="#f1f5f9"/><text x="453" y="109" fill="#64748b">4</text>
    <rect x="488" y="92" width="22" height="15" rx="3" fill="#f1f5f9"/><text x="499" y="103" fill="#64748b">5</text>
    <rect x="530" y="102" width="48" height="16" rx="3" fill="#fef3c7" stroke="#b45309"/><text x="554" y="114" fill="#b45309">3 (min)</text>
    <rect x="550" y="138" width="22" height="15" rx="3" fill="#f1f5f9"/><text x="561" y="149" fill="#64748b">2</text>
  </g>
  <!-- Nodes -->
  <circle cx="400" cy="64" r="13" fill="#4338ca" stroke="#3730a3" stroke-width="1.8"/>
  <circle cx="484" cy="56" r="13" fill="#4338ca" stroke="#3730a3" stroke-width="1.8"/>
  <circle cx="564" cy="72" r="13" fill="#4338ca" stroke="#3730a3" stroke-width="1.8"/>
  <circle cx="514" cy="146" r="13" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
  <circle cx="602" cy="150" r="13" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/>
  <g font-size="11" font-weight="800" text-anchor="middle" dominant-baseline="central">
    <text x="400" y="64" fill="#ffffff">A</text><text x="484" y="56" fill="#ffffff">B</text><text x="564" y="72" fill="#ffffff">C</text>
    <text x="514" y="146" fill="#b45309">D</text><text x="602" y="150" fill="#475569">E</text>
  </g>
  <text x="494" y="186" font-size="10" font-weight="700" fill="#b45309" text-anchor="middle">Các cầu nối ra ngoài: A-D(4), B-D(5), C-D(3) → chọn 3!</text>
  <text x="494" y="202" font-size="10" fill="#475569" text-anchor="middle">Thứ tự kết nạp đỉnh: A → B → C → D → E (tổng = 8)</text>
</svg>
</div>`;

const SVG_TOPO_DIJKSTRA = `
<div class="svg-box">
<svg viewBox="0 0 680 232" width="680" height="232" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Left: Kahn Topological Sort -->
  <text x="160" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Thuật toán Kahn — Xóa dần đỉnh deg<tspan baseline-shift="super" font-size="8.5">-</tspan> = 0</text>
  <!-- Directed edges -->
  <g stroke="#64748b" stroke-width="1.7">
    <line x1="56" y1="104" x2="108" y2="66"/><line x1="56" y1="104" x2="108" y2="142"/>
    <line x1="136" y1="62" x2="188" y2="62"/>
    <line x1="136" y1="136" x2="188" y2="70"/>
    <line x1="136" y1="146" x2="188" y2="146"/>
    <line x1="216" y1="66" x2="266" y2="100"/>
    <line x1="216" y1="142" x2="266" y2="108"/>
  </g>
  <!-- Arrowheads -->
  <g fill="#64748b">
    <polygon points="111,64 103,65 107,71"/><polygon points="111,144 107,137 103,143"/>
    <polygon points="191,62 183,58 183,66"/><polygon points="191,67 183,70 189,75"/>
    <polygon points="191,146 183,142 183,150"/>
    <polygon points="269,102 261,99 264,106"/><polygon points="269,106 264,102 261,109"/>
  </g>
  <!-- Nodes colored by peel wave -->
  <circle cx="44" cy="104" r="14" fill="#0f766e" stroke="#0f766e" stroke-width="1.8"/>
  <circle cx="122" cy="62" r="14" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.6"/>
  <circle cx="122" cy="146" r="14" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.6"/>
  <circle cx="202" cy="62" r="14" fill="#eef2ff" stroke="#4338ca" stroke-width="1.6"/>
  <circle cx="202" cy="146" r="14" fill="#eef2ff" stroke="#4338ca" stroke-width="1.6"/>
  <circle cx="280" cy="104" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
  <g font-size="11" font-weight="800" text-anchor="middle" dominant-baseline="central">
    <text x="44" y="104" fill="#ffffff">1</text>
    <text x="122" y="62" fill="#0f172a">2</text><text x="122" y="146" fill="#0f172a">3</text>
    <text x="202" y="62" fill="#0f172a">4</text><text x="202" y="146" fill="#0f172a">5</text>
    <text x="280" y="104" fill="#0f172a">6</text>
  </g>
  <!-- Initial in-degree badges -->
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="9.5" font-weight="700" text-anchor="middle">
    <text x="44" y="129" fill="#0f766e">deg=0</text>
    <text x="122" y="42" fill="#475569">deg=1</text><text x="122" y="170" fill="#475569">deg=1</text>
    <text x="202" y="42" fill="#475569">deg=2</text><text x="202" y="170" fill="#475569">deg=1</text>
    <text x="280" y="129" fill="#b45309">deg=2</text>
  </g>
  <text x="160" y="196" font-size="10.5" font-weight="700" fill="#4338ca" text-anchor="middle">Bóc từng lớp: 1 → 2, 3 → 4, 5 → 6</text>
  <text x="160" y="212" font-size="9.8" fill="#475569" text-anchor="middle">Nếu bị kẹt (không đỉnh nào deg=0) → có chu trình!</text>

  <line x1="326" y1="14" x2="326" y2="218" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Dijkstra Relaxation & k=T guarantee -->
  <text x="494" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Dijkstra — Chốt k = T &amp; Cập nhật (d, p)</text>
  <!-- Settled set S (k=T) -->
  <rect x="342" y="38" width="126" height="122" rx="12" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 3"/>
  <text x="405" y="54" font-size="9.5" font-weight="800" fill="#0f766e" text-anchor="middle">Đã chốt (k = T)</text>

  <!-- Edges -->
  <line x1="376" y1="104" x2="432" y2="104" stroke="#0f766e" stroke-width="2.2"/>
  <line x1="448" y1="98" x2="546" y2="66" stroke="#15803d" stroke-width="2.4"/>
  <polygon points="550,65 541,64 544,71" fill="#15803d"/>
  <line x1="448" y1="112" x2="546" y2="144" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="4 2"/>
  <polygon points="550,145 544,139 541,146" fill="#b91c1c"/>

  <!-- Nodes -->
  <circle cx="364" cy="104" r="14" fill="#0f766e"/>
  <circle cx="436" cy="104" r="15" fill="#4338ca"/>
  <circle cx="564" cy="64" r="15" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
  <circle cx="564" cy="146" r="15" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.8"/>
  <g font-size="11" font-weight="800" text-anchor="middle" dominant-baseline="central">
    <text x="364" y="104" fill="#ffffff">s</text>
    <text x="436" y="104" fill="#ffffff">u</text>
    <text x="564" y="64" fill="#15803d">v1</text>
    <text x="564" y="146" fill="#b91c1c">v2</text>
  </g>
  <!-- Edge weights & updates -->
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="9.5" font-weight="700">
    <text x="400" y="96" fill="#0f766e" text-anchor="middle">2</text>
    <text x="436" y="130" fill="#4338ca" text-anchor="middle">d=2 (min)</text>
    <text x="498" y="72" fill="#15803d" text-anchor="middle">w = 2</text>
    <text x="498" y="140" fill="#b91c1c" text-anchor="middle">w = 6</text>
    <text x="586" y="60" fill="#15803d">2+2=4 &lt; ∞</text>
    <text x="586" y="74" fill="#15803d">→ (4, u)</text>
    <text x="586" y="142" fill="#b91c1c">2+6=8 &gt; 4</text>
    <text x="586" y="156" fill="#64748b">→ giữ (4, s)</text>
  </g>
  <text x="494" y="196" font-size="10.5" font-weight="700" fill="#0f766e" text-anchor="middle">Vì mọi cạnh w ≥ 0: đường vòng luôn ≥ d[u] → chốt u an toàn!</text>
  <text x="494" y="212" font-size="9.8" fill="#475569" text-anchor="middle">Cập nhật cả d[v] lẫn p[v] = u mỗi khi tìm được đường ngắn hơn!</text>
</svg>
</div>`;

const SVG_HEAP_ARRAY = `
<div class="svg-box">
<svg viewBox="0 0 620 185" width="620" height="185" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <text x="150" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Cây Max-Heap (đánh số 1..6)</text>
  <g stroke="#4338ca" stroke-width="1.8">
    <line x1="150" y1="48" x2="85" y2="96"/><line x1="150" y1="48" x2="215" y2="96"/>
    <line x1="85" y1="96" x2="50" y2="148"/><line x1="85" y1="96" x2="120" y2="148"/>
    <line x1="215" y1="96" x2="180" y2="148"/>
  </g>
  <g stroke="#4338ca" stroke-width="1.7" fill="#eef2ff">
    <circle cx="150" cy="48" r="15"/><circle cx="85" cy="96" r="15"/><circle cx="215" cy="96" r="15"/>
    <circle cx="50" cy="148" r="15" fill="#f0fdfa" stroke="#0f766e"/>
    <circle cx="120" cy="148" r="15" fill="#f0fdfa" stroke="#0f766e"/>
    <circle cx="180" cy="148" r="15" fill="#f0fdfa" stroke="#0f766e"/>
  </g>
  <g font-size="11.5" font-weight="800" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="150" y="48">89</text><text x="85" y="96">69</text><text x="215" y="96">78</text>
    <text x="50" y="148">62</text><text x="120" y="148">25</text><text x="180" y="148">76</text>
  </g>
  <g font-size="10" fill="#64748b" font-family="'Roboto Mono', Consolas, monospace">
    <text x="170" y="45">[1]</text><text x="56" y="94">[2]</text><text x="235" y="94">[3]</text>
    <text x="20" y="148">[4]</text><text x="140" y="148">[5]</text><text x="200" y="148">[6]</text>
  </g>

  <text x="455" y="25" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Lưu thẳng thành mảng 1 chiều (không cần con trỏ!)</text>
  <g stroke="#4338ca" stroke-width="1.5" fill="#eef2ff">
    <rect x="305" y="45" width="48" height="34"/><rect x="353" y="45" width="48" height="34"/><rect x="401" y="45" width="48" height="34"/>
  </g>
  <g stroke="#0f766e" stroke-width="1.5" fill="#f0fdfa">
    <rect x="449" y="45" width="48" height="34"/><rect x="497" y="45" width="48" height="34"/><rect x="545" y="45" width="48" height="34"/>
  </g>
  <g font-size="12" font-weight="800" text-anchor="middle" fill="#0f172a">
    <text x="329" y="66">89</text><text x="377" y="66">69</text><text x="425" y="66">78</text>
    <text x="473" y="66">62</text><text x="521" y="66">25</text><text x="569" y="66">76</text>
  </g>
  <g font-size="10.5" font-family="'Roboto Mono', Consolas, monospace" text-anchor="middle" fill="#64748b">
    <text x="329" y="93">1</text><text x="377" y="93">2</text><text x="425" y="93">3</text>
    <text x="473" y="93">4</text><text x="521" y="93">5</text><text x="569" y="93">6</text>
  </g>
  <text x="377" y="114" font-size="11" font-weight="700" fill="#4338ca" text-anchor="middle">← Nút nhánh (1..⌊n/2⌋) →</text>
  <text x="521" y="114" font-size="11" font-weight="700" fill="#0f766e" text-anchor="middle">← Nút lá (đã vun sẵn!) →</text>
  <text x="305" y="145" font-size="11.5" fill="#475569">• 1-indexed: Cha = i/2 | Trái = 2i | Phải = 2i+1</text>
  <text x="305" y="165" font-size="11.5" fill="#475569">• 0-indexed (mảng C): Cha = (i-1)/2 | Trái = 2i+1 | Phải = 2i+2</text>
</svg>
</div>`;

const SVG_BFS_VS_DFS = `
<div class="svg-box">
<svg viewBox="0 0 620 175" width="620" height="175" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- BFS -->
  <text x="150" y="18" font-size="12.5" font-weight="800" fill="#0f766e" text-anchor="middle">BFS — Sóng nước loang tròn (Queue)</text>
  <circle cx="150" cy="95" r="65" fill="none" stroke="#99f6e4" stroke-width="2" stroke-dasharray="5 4"/>
  <circle cx="150" cy="95" r="35" fill="none" stroke="#5eead4" stroke-width="2" stroke-dasharray="5 4"/>
  <g stroke="#0f766e" stroke-width="1.6">
    <line x1="150" y1="95" x2="120" y2="75"/><line x1="150" y1="95" x2="180" y2="75"/>
    <line x1="120" y1="75" x2="90" y2="115"/><line x1="180" y1="75" x2="210" y2="115"/>
  </g>
  <g stroke="#0f766e" stroke-width="1.6" fill="#ccfbf1">
    <circle cx="150" cy="95" r="13" fill="#0f766e"/><circle cx="120" cy="75" r="12"/><circle cx="180" cy="75" r="12"/>
    <circle cx="90" cy="115" r="12" fill="#f0fdfa"/><circle cx="210" cy="115" r="12" fill="#f0fdfa"/>
  </g>
  <g font-size="10.5" font-weight="800" text-anchor="middle" dominant-baseline="central">
    <text x="150" y="95" fill="#fff">A</text><text x="120" y="75" fill="#0f172a">B</text><text x="180" y="75" fill="#0f172a">C</text>
    <text x="90" y="115" fill="#0f172a">D</text><text x="210" y="115" fill="#0f172a">E</text>
  </g>
  <text x="150" y="168" font-size="11" fill="#475569" text-anchor="middle">Thăm hết lớp cách 1 cạnh (B,C) rồi mới sang lớp 2 (D,E)</text>

  <line x1="310" y1="15" x2="310" y2="165" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- DFS -->
  <text x="465" y="18" font-size="12.5" font-weight="800" fill="#4338ca" text-anchor="middle">DFS — Đi sâu hết nhánh rồi quay lui (Stack)</text>
  <g stroke="#4338ca" stroke-width="1.8">
    <line x1="465" y1="45" x2="415" y2="85"/><line x1="415" y1="85" x2="385" y2="130"/>
    <line x1="465" y1="45" x2="515" y2="85"/><line x1="515" y1="85" x2="545" y2="130"/>
  </g>
  <g stroke="#4338ca" stroke-width="1.6" fill="#eef2ff">
    <circle cx="465" cy="45" r="13" fill="#4338ca"/><circle cx="415" cy="85" r="12"/><circle cx="385" cy="130" r="12"/>
    <circle cx="515" cy="85" r="12"/><circle cx="545" cy="130" r="12"/>
  </g>
  <g font-size="10.5" font-weight="800" text-anchor="middle" dominant-baseline="central">
    <text x="465" y="45" fill="#fff">A</text><text x="415" y="85" fill="#0f172a">B</text><text x="385" y="130" fill="#0f172a">D</text>
    <text x="515" y="85" fill="#0f172a">C</text><text x="545" y="130" fill="#0f172a">E</text>
  </g>
  <text x="465" y="168" font-size="11" fill="#475569" text-anchor="middle">Đâm thẳng A → B → D kịch đường mới quay về A → C → E</text>
</svg>
</div>`;

window.DSA_THEORY_DEEP.heap = {
  essence: `
    <p><strong>Tại sao cần Heap?</strong> Hãy tưởng tượng bạn có 10.000 bệnh nhân cấp cứu (hoặc 10.000 đỉnh cần lấy đỉnh có khoảng cách nhỏ nhất trong Dijkstra). Nếu dùng mảng thường, mỗi lần tìm người nặng nhất mất O(n); nếu sắp xếp lại cả mảng thì càng chậm O(n log n). <strong>Heap</strong> được sinh ra để trả lời câu hỏi <em>"Ai lớn nhất (hoặc nhỏ nhất)?"</em> ngay lập tức trong <strong>O(1)</strong> (nằm ngay ở gốc!), còn lúc thêm/rút người đó đi chỉ cần sắp lại 1 nhánh cao <code>log n</code>!</p>
    <p><strong>Sự thiên tài của Heap:</strong> Vì ép cấu trúc là <em>Cây nhị phân hoàn chỉnh</em> (không có lỗ trống ở giữa), ta <strong>không cần tạo <code>struct Node</code> hay con trỏ trái/phải</strong> — cứ nhét thẳng vào mảng 1 chiều là tính ra ngay vị trí cha/con!</p>
    ${SVG_HEAP_ARRAY}
  `,
  mechanics: `
    <h4>1. Hai thao tác cốt lõi của Max-Heap</h4>
    <ul>
      <li><strong>Vun xuống 1 nút (<code>heapify(a, n, i)</code> — O(log n)):</strong> Giả sử 2 cây con trái &amp; phải bên dưới nút <code>i</code> đã là Max-Heap sẵn, chỉ có mình nút <code>i</code> là đang bị nhỏ hơn con. Ta so sánh <code>a[i]</code> với 2 con của nó → nếu có con lớn hơn, <strong>đổi chỗ <code>a[i]</code> với đứa con LỚN HƠN</strong>, rồi tiếp tục kiểm tra đi xuống tại vị trí đứa con vừa đổi chỗ cho tới khi cha ≥ con hoặc chạm lá!</li>
      <li><strong>Xây dựng đống từ mảng lộn xộn (<code>buildMaxHeap</code> — O(n)):</strong>
        <br><em>Tại sao phải chạy ngược từ <code>⌊n/2⌋</code> về <code>1</code> (chứ không chạy xuôi từ <code>1</code> xuống)?</em>
        <br>Vì <code>heapify(i)</code> yêu cầu 2 cây con dưới <code>i</code> phải đã là đống trước! Các nút từ <code>⌊n/2⌋ + 1 .. n</code> là <strong>nút lá</strong> (cây 1 nút mặc nhiên đã là đống rồi). Nên ta bắt đầu vun từ <strong>nút nhánh có số thứ tự lớn nhất</strong> <code>⌊n/2⌋</code> đi ngược lên gốc <code>1</code> — đến nút nào thì 2 cây con dưới nó chắc chắn đã được vun xong xuôi!</li>
      <li><strong>Chèn từng phần tử (Sift-Up — Đề 2022.2 &amp; 2023.1):</strong> Khác với Build-Heap từ mảng có sẵn, khi thêm từng phần tử <code>v</code> mới vào cuối mảng đống (<code>k = count++</code>), ta so <code>v</code> với nút <strong>cha <code>(k - 1)/2</code></strong> và đẩy ngược lên gốc tới khi thỏa tính chất đống (mất O(log n) mỗi phần tử). Chú ý: <em>phần tử nhỏ nhất trong Max-Heap luôn nằm ở một trong các nút lá!</em></li>
    </ul>
    ${SVG_HEAP_SIFT}

    <h4>2. Tại sao Build-Heap lại là O(n) chứ không phải O(n log n)?</h4>
    <p>Dù ta gọi <code>heapify</code> khoảng <code>n/2</code> lần, hầu hết các nút nằm ở gần đáy cây nên chỉ trượt xuống 1 hoặc 2 bước; chỉ có duy nhất 1 nút gốc mới có thể trượt tối đa <code>log<sub>2</sub>n</code> bước. Cộng tổng chiều cao trượt của tất cả các nút ra kết quả toán học bị chặn bởi <strong>2n = O(n)</strong>!</p>
  `,
  traps: `
    <ul>
      <li><strong>Nhầm lẫn giữa Heap và BST:</strong> Heap KHÔNG có quy tắc trái &lt; cha &lt; phải! Con trái hoàn toàn có thể lớn hơn hoặc nhỏ hơn con phải, miễn cả hai cùng ≤ cha (Max-Heap). Vì vậy tìm một giá trị <code>x</code> bất kỳ trong Heap tốn tới <strong>O(n)</strong>!</li>
      <li><strong>Nhầm chỉ số 1-indexed vs 0-indexed:</strong> Làm bài chạy tay giấy thường đánh số mảng <code>1..n</code> (<code>l = 2i, r = 2i+1</code>, vun từ <code>n/2</code> về <code>1</code>); viết code C mảng <code>0..n-1</code> phải nhớ <code>l = 2i+1, r = 2i+2</code>, vun từ <code>n/2 - 1</code> về <code>0</code>!</li>
    </ul>
  `,
  summaryHtml: `
    <table class="dsa-table full-width">
      <thead><tr><th class="left">Thao tác trên Heap</th><th>Độ phức tạp</th><th class="left">Ghi chú bản chất</th></tr></thead>
      <tbody>
        <tr><td class="left">Xem Max (Max-Heap) / Min (Min-Heap)</td><td><strong>O(1)</strong></td><td class="left">Nằm ngay tại gốc <code>a[0]</code> (hoặc <code>a[1]</code>)</td></tr>
        <tr><td class="left">Vun 1 nút (<code>heapify</code>) / Chèn / Rút gốc</td><td><strong>O(log n)</strong></td><td class="left">Trượt tối đa dọc theo chiều cao cây</td></tr>
        <tr><td class="left">Xây dựng đống ban đầu (<code>buildHeap</code>)</td><td><strong>O(n)</strong></td><td class="left">Vun ngược từ nút nhánh lớn nhất về gốc</td></tr>
        <tr><td class="left">Tìm một khóa x bất kỳ</td><td><strong>O(n)</strong></td><td class="left">Không phân biệt trái/phải như BST</td></tr>
      </tbody>
    </table>
  `
};

window.DSA_THEORY_DEEP.sorting = {
  essence: `
    <p><strong>Đừng học thuộc code 7 thuật toán như vẹt — hãy nhớ hình ảnh hành động của từng thuật toán, từ đó tự viết ra code C và tự chạy tay được ngay!</strong></p>
    <ul>
      <li><strong>Insertion Sort (Chèn) = Xếp bài tây trên tay:</strong> Tay trái cầm xấp bài đã xếp tăng dần. Tay phải rút từng lá bài mới (<code>key</code>), kéo các lá lớn hơn trên tay trái sang phải để chừa đúng 1 khe rồi chèn lá mới vào. <em>→ Bài gần xếp sẵn rồi thì chẳng cần kéo lá nào → nhanh như gió <strong>O(n)</strong>!</em></li>
      <li><strong>Selection Sort (Chọn) = Chọn học sinh thấp nhất xếp đầu hàng:</strong> Quét hết cả lớp tìm đúng 1 bạn thấp nhất đổi lên vị trí 1; rồi quét phần còn lại tìm bạn thấp nhì đổi lên vị trí 2... <em>→ Dù lớp đã xếp sẵn vẫn phải quét hết cả lớp mới dám chắc ai thấp nhất → luôn <strong>O(n<sup>2</sup>)</strong>, bù lại số lần đổi chỗ cực ít (≤ n - 1)!</em></li>
      <li><strong>Bubble Sort (Nổi bọt) = So từng cặp đứng cạnh nhau:</strong> Ai đứng sai thứ tự thì đổi chỗ ngay. Sau 1 lượt, phần tử cực trị "nổi" về đúng đầu/cuối. <strong>Bản cải tiến</strong> thêm cờ <code>swapped</code>: nếu cả lượt không ai phải đổi chỗ chứng tỏ cả hàng đã đúng thứ tự → dừng sớm (Best <strong>O(n)</strong>)!</li>
      <li><strong>Quick / Partition Sort (Phân đoạn) = Chọn 1 bạn làm mốc đứng giữa:</strong> Dồn toàn bộ người thấp hơn mốc sang trái, cao hơn mốc sang phải → <strong>bạn làm mốc đứng chuẩn vị trí vĩnh viễn!</strong> Rồi gọi đệ quy làm y hệt cho 2 nhóm trái &amp; phải.</li>
      <li><strong>Merge Sort (Trộn) = Chia nhỏ rồi ghép 2 hàng đã xếp:</strong> Xé đôi liên tục tới khi mỗi nhóm chỉ còn 1 người (1 người = tự động đã xếp!). Sau đó trộn từng cặp 2 hàng đã xếp thành 1 hàng lớn hơn bằng cách luôn lấy người đứng đầu nhỏ hơn trong 2 hàng.</li>
      <li><strong>Heap Sort (Vun đống) = Giải đấu loại trực tiếp bằng Max-Heap:</strong> Vun Max-Heap để ông lớn nhất lên gốc → đổi gốc xuống cuối mảng (chốt vị trí!) → co kích thước đống lại bớt 1 và vun lại gốc để tìm ông lớn nhì!</li>
    </ul>
  `,
  mechanics: `
    <h4>1. Chi tiết quy ước chạy tay chuẩn ET2100 Bách Khoa (CỰC QUAN TRỌNG!)</h4>
    <ul>
      <li><strong>Partition Sort (chốt đầu — dùng ở Đề 2020.2, 2024.1 Câu 15, 2024.2 Câu 25):</strong>
        <br>Chọn <code>pivot = a[low]</code>. Cho <code>i</code> chạy từ trái sang phải tìm phần tử <code>&gt; pivot</code>; <code>j</code> chạy từ phải sang trái tìm phần tử <code>&lt;= pivot</code>.
        <br>• Nếu <code>i &lt; j</code>: đổi chỗ <code>a[i]</code> và <code>a[j]</code> rồi đi tiếp.
        <br>• Khi <code>i &gt; j</code> (hai con trỏ vượt qua nhau): <strong>đổi chỗ chốt <code>a[low]</code> với <code>a[j]</code></strong>! Lúc này chốt nằm ở <code>j</code>, bên trái toàn ≤ chốt, bên phải toàn ≥ chốt.</li>
      <li><strong>Quick Sort (chốt cuối — Đề 2025.1 Câu 9):</strong>
        <br>Chọn <code>pivot = a[high]</code>. <code>i</code> tìm từ trái sang <code>&gt; pivot</code>, <code>j</code> tìm từ <code>high - 1</code> sang trái <code>&lt; pivot</code>, đổi <code>a[i] ↔ a[j]</code>; khi <code>i &gt; j</code> thì đổi <code>a[i]</code> với chốt <code>a[high]</code>!</li>
      <li><strong>Bubble Sort trong slide ET2100:</strong> Hay quét từ <strong>phải sang trái</strong> để đẩy phần tử <strong>nhỏ nhất về đầu</strong> (Đề 2024.1 Câu 16, 2025.1 Câu 15). Khi đi thi trắc nghiệm, luôn đọc kỹ hướng quét đề cho!</li>
    </ul>
    ${SVG_PARTITION_ET2100}
    ${SVG_MERGE_SORT}

    <h4>2. Hiểu bản chất "Tính ổn định" (Stable Sort)</h4>
    <p>Giả sử có 2 sinh viên <strong>(An, 8đ)</strong> đứng trước <strong>(Bình, 8đ)</strong>. Nếu sau khi sắp xếp theo điểm, <strong>An</strong> vẫn chắc chắn đứng trước <strong>Bình</strong> thì thuật toán là <strong>Ổn định (Stable)</strong>.</p>
    <ul>
      <li><strong>Tại sao Insertion, Bubble, Merge ỔN ĐỊNH?</strong> Vì chúng chỉ so sánh/đổi chỗ phần tử kề nhau (với điều kiện <code>&gt;</code> chặt, không đổi khi <code>==</code>) hoặc ưu tiên lấy nửa trái trước khi bằng nhau (Merge).</li>
      <li><strong>Tại sao Selection, Quick, Heap KHÔNG ỔN ĐỊNH?</strong> Vì chúng thực hiện các cú <em>nhảy đổi chỗ tầm xa</em>, dễ hất phần tử bằng nhau đứng trước nhảy tít ra sau!</li>
    </ul>
  `,
  traps: `
    <ul>
      <li><strong>Khi nào QuickSort bị chậm xuống O(n<sup>2</sup>)?</strong> Khi mảng <em>đã sắp xếp sẵn (tăng hoặc giảm)</em> mà lại chọn chốt ở đầu hoặc cuối → mỗi lần phân đoạn chỉ tách ra 0 phần tử và n-1 phần tử, biến thành cây lệch dài n tầng!</li>
      <li><strong>Chọn thuật toán cho mảng gần như đã sắp xếp:</strong> Chọn ngay <strong>Insertion Sort</strong> (hoặc Improved Bubble) vì đạt O(n), đừng chọn QuickSort!</li>
    </ul>
  `,
  summaryHtml: `
    <table class="dsa-table full-width">
      <thead><tr><th class="left">Thuật toán</th><th>Tốt nhất</th><th>TB</th><th>Xấu nhất</th><th>Bộ nhớ phụ</th><th>Ổn định</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>Insertion Sort</strong></td><td><strong>O(n)</strong></td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(1)</td><td>Có</td></tr>
        <tr><td class="left"><strong>Selection Sort</strong></td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(1)</td><td>Không</td></tr>
        <tr><td class="left"><strong>Bubble Sort (gốc)</strong></td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(1)</td><td>Có</td></tr>
        <tr><td class="left"><strong>Improved Bubble</strong></td><td><strong>O(n)</strong></td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(1)</td><td>Có</td></tr>
        <tr><td class="left"><strong>Quick / Partition</strong></td><td>O(n log n)</td><td>O(n log n)</td><td><strong>O(n<sup>2</sup>)</strong></td><td>O(log n)</td><td>Không</td></tr>
        <tr><td class="left"><strong>Merge Sort</strong></td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td><strong>O(n)</strong></td><td>Có</td></tr>
        <tr><td class="left"><strong>Heap Sort</strong></td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>Không</td></tr>
      </tbody>
    </table>
  `
};

window.DSA_THEORY_DEEP.searching = {
  essence: `
    <p><strong>Sự tiến hóa qua 3 cấp độ tìm kiếm (từ O(n) → O(log n) → O(1)):</strong></p>
    <ol>
      <li><strong>Tìm kiếm tuần tự — O(n):</strong> Sách chưa sắp thứ tự, đành lật từng trang từ đầu đến cuối.</li>
      <li><strong>Tìm kiếm nhị phân — O(log n):</strong> Giống tra từ điển đã xếp A→Z! Mở ngay <strong>trang giữa</strong>: từ cần tìm lớn hơn thì vứt hẳn nửa đầu sách, nhỏ hơn thì vứt hẳn nửa sau. Mỗi 1 câu hỏi loại được đúng <strong>50% dữ liệu</strong> → 1 triệu phần tử chỉ cần hỏi tối đa 20 lần!</li>
      <li><strong>Tìm kiếm trực tiếp / Hàm băm (Hash) — O(1):</strong> Thay vì tìm, ta dùng <em>công thức toán học</em> <code>H(k)</code> biến thẳng khóa <code>k</code> thành <strong>số ngăn tủ</strong>! Muốn lấy đồ chỉ cần bấm máy tính <code>k % m</code> rồi mở đúng ngăn đó trong 1 bước!</li>
    </ol>
  `,
  mechanics: `
    <h4>1. Tại sao DSLK đơn đã sắp xếp vẫn KHÔNG tìm kiếm nhị phân O(log n) được?</h4>
    <p>Để Binary Search chạy nhanh, bạn phải nhảy thẳng tới phần tử ở giữa <code>a[mid]</code> trong <strong>O(1)</strong>. Mảng làm được nhờ tính địa chỉ <code>Base + mid×s</code>; còn DSLK đơn muốn tới nút giữa vẫn phải đi bộ <code>n/2</code> bước → tổng số bước là <code>n/2 + n/4 + n/8 + ... = n = O(n)</code>, chẳng nhanh hơn tìm tuần tự!</p>

    <h4>2. Hiểu bản chất Hàm băm &amp; Đụng độ (Collision)</h4>
    <p>Ví dụ thực tế trong đề cương: tập 6 khóa <code>K = {30, 20, 11, 9, 3, 60}</code>.</p>
    <ul>
      <li>Dùng <code>H(k) = k mod 4</code> (chỉ có 4 ngăn tủ <code>0, 1, 2, 3</code>): nhét 6 khóa vào 4 ngăn thì theo nguyên lý chuồng bồ câu, <strong>chắc chắn có khóa đụng nhau</strong> (<code>11</code> và <code>3</code> đều ra ngăn 3; <code>20</code> và <code>60</code> đều ra ngăn 0).</li>
      <li>Dùng <code>H(k) = k mod 5</code>: có tới 3 số chia hết cho 5 (<code>30, 20, 60</code>) cùng rơi vào ngăn 0 gây <strong>dồn cụm (clustering)</strong>, trong khi ngăn 2 trống trơn! → <em>Bài học:</em> Nên chọn kích thước bảng <code>m</code> là <strong>số nguyên tố lớn hơn số lượng khóa</strong> và không cùng ước chung với quy luật dữ liệu.</li>
    </ul>
    <p><strong>Hai cách xử lý khi 2 khóa rơi vào cùng 1 ngăn:</strong></p>
    <ul>
      <li><strong>Nối kết trực tiếp (Separate Chaining):</strong> Mỗi ngăn tủ treo 1 <strong>DSLK</strong> — ai trùng ngăn cứ nối tiếp vào sợi xích ở ngăn đó (ưu điểm: không bao giờ đầy bảng, dễ xóa).</li>
      <li><strong>Địa chỉ mở — Dò tuyến tính (Linear Probing):</strong> Ngăn <code>H(k)</code> có người chiếm rồi thì đi sang ngăn kế tiếp <code>(H(k) + 1) % m</code>, <code>(H(k) + 2) % m</code>... cho tới khi thấy ô trống (điều kiện: kích thước bảng <code>m ≥</code> số khóa).</li>
    </ul>
    ${SVG_HASH_COLLISION}
  `,
  traps: `
    <ul>
      <li><strong>Bẫy Binary Search:</strong> Đề 2025.1 Câu 12 cho mảng <code>[3, 6, 9, 12, 15, 18, 21, 24, 27]</code> tìm <code>9</code> — đừng thấy "đã sắp xếp" là vội khoanh Binary Search nhanh hơn! Linear Search mất 3 bước (3, 6, 9), Binary Search cũng mất đúng 3 bước (mid=15 → 6 → 9) → <strong>bằng nhau</strong>!</li>
      <li><strong>Công thức <code>mid</code> trong C:</strong> Dùng <code>left + (right - left) / 2</code> để tránh tràn số int khi <code>left + right</code> quá lớn; chia nguyên luôn làm tròn xuống.</li>
    </ul>
  `,
  summaryHtml: `
    <table class="dsa-table full-width">
      <thead><tr><th class="left">Thuật toán tìm kiếm</th><th>Điều kiện</th><th>Trung bình</th><th>Xấu nhất</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>Tuần tự (Linear)</strong></td><td>Mọi dữ liệu</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td class="left"><strong>Nhị phân (Binary)</strong></td><td><strong>Mảng</strong> đã sắp xếp</td><td>O(log n)</td><td>O(log n)</td></tr>
        <tr><td class="left"><strong>Hàm băm (Hash)</strong></td><td>Có hàm băm H(k)</td><td><strong>O(1)</strong></td><td>O(n) <em>(đụng độ hết)</em></td></tr>
      </tbody>
    </table>
  `
};

window.DSA_THEORY_DEEP.graphs = {
  essence: `
    <p><strong>Bản chất của Đồ thị G = (V, E):</strong> Là cấu trúc tổng quát nhất trong môn học (cả DSLK và Cây thực chất đều là trường hợp đặc biệt của Đồ thị!). Bất cứ thứ gì có <em>đối tượng (đỉnh V)</em> và <em>mối liên hệ (cạnh/cung E)</em> — bản đồ đường đi, mạng máy tính, môn học tiên quyết — đều là Đồ thị.</p>
    <p><strong>Phần Đồ thị trong đề cương KHÔNG yêu cầu viết code, chỉ yêu cầu hiểu bản chất &amp; thành thạo chạy tay / lập bảng!</strong></p>
  `,
  mechanics: `
    <h4>1. Chọn cách lưu đồ thị: Ma trận kề vs Danh sách kề</h4>
    <ul>
      <li><strong>Ma trận đỉnh kề A (n × n):</strong> Kẻ bảng 2 chiều, có cạnh thì điền <code>1</code>, không thì <code>0</code>. Hỏi "u có nối v không?" nhìn 1 ô <code>A[u][v]</code> ra ngay trong <strong>O(1)</strong>. Nhược điểm: luôn tốn <strong>O(V<sup>2</sup>)</strong> ô nhớ → nếu có 10.000 đỉnh mà chỉ có 20.000 cạnh (<em>đồ thị thưa</em>), gần 100 triệu ô toàn số 0 cực lãng phí!</li>
      <li><strong>Ma trận cạnh kề / trọng số C:</strong> Chỉ dùng cho <strong>đồ thị có trọng số</strong>, ô <code>C[i][j]</code> ghi thẳng trọng số <code>w(i, j)</code> (không có cạnh ghi <code>θ</code> hoặc <code>∞</code>).</li>
      <li><strong>Danh sách kề:</strong> Mỗi đỉnh chỉ giữ 1 DSLK ghi đúng những hàng xóm nối trực tiếp với nó → bộ nhớ chỉ tốn <strong>O(V + E)</strong>, cực lý tưởng cho <strong>đồ thị thưa</strong>! Nhược điểm: muốn kiểm tra có cạnh (u, v) phải quét danh sách hàng xóm của u tốn tối đa <strong>O(V)</strong>.</li>
    </ul>

    <h4>2. Bản chất BFS vs DFS</h4>
    ${SVG_BFS_VS_DFS}
    <ul>
      <li><strong>BFS (dùng Queue):</strong> Loang từng lớp khoảng cách 1, 2, 3... Do đó lần đầu chạm tới đỉnh nào chắc chắn đó là <strong>đường đi ít cạnh nhất</strong> (ứng dụng bài lưới 2D Đề 2016 Câu 8!).</li>
      <li><strong>DFS (dùng Stack / Đệ quy):</strong> Đâm sâu kịch đường rồi quay lui (ứng dụng kiểm tra chu trình, tìm thành phần liên thông, sắp xếp Topo).</li>
    </ul>

    <h4>3. Cây khung cực tiểu (MST — Kruskal vs Prim)</h4>
    <p><strong>Bài toán đời thực:</strong> Có <code>n</code> thành phố, cần nối dây cáp sao cho mọi thành phố thông nhau với <strong>tổng chiều dài dây nhỏ nhất</strong>. Mạng lưới tối ưu chắc chắn không có vòng khép kín thừa (vì cắt 1 cạnh trong vòng vẫn thông mà rẻ hơn!) → luôn có đúng <strong><code>n - 1</code> cạnh</strong>!</p>
    <ul>
      <li><strong>Kruskal (nhìn toàn cục theo cạnh):</strong> Xếp tất cả cạnh từ rẻ → đắt; nhặt từng cạnh bỏ vào nếu nó <em>không tạo chu trình</em> (kiểm tra cực nhanh bằng cấu trúc <strong>Disjoint Set / Union-Find</strong>); đủ <code>n - 1</code> cạnh thì dừng.</li>
      <li><strong>Prim (mở rộng vết loang từ 1 đỉnh):</strong> Chọn 1 đỉnh gốc bất kỳ (vùng đã có điện). Mỗi bước chọn cạnh <strong>rẻ nhất nối 1 đỉnh trong vùng với 1 đỉnh ngoài vùng</strong> để mở rộng vùng lên cho tới khi phủ đủ <code>n</code> đỉnh.</li>
    </ul>
    ${SVG_MST_KRUSKAL_PRIM}

    <h4>4. Sắp xếp Topo (Thuật toán Kahn)</h4>
    <p><strong>Hình dung:</strong> Xếp thứ tự học các môn đại học có điều kiện tiên quyết (cung <code>A → B</code> nghĩa là phải học A trước B). Môn nào không cần học môn nào trước (bán bậc vào <code>deg<sup>-</sup> = 0</code>) thì học ngay → học xong gạch bỏ môn đó (giảm <code>deg<sup>-</sup></code> của các môn đứng sau nó đi 1). Lặp lại tới hết! Nếu bị kẹt (còn môn mà chẳng môn nào có <code>deg<sup>-</sup> = 0</code>) nghĩa là bị <strong>vòng tròn tiên quyết (có chu trình)</strong> → không có thứ tự Topo!</p>

    <h4>5. Bản chất 3 bài toán Tìm đường trọng tâm</h4>
    <ul>
      <li><strong>Ma trận lũy thừa <code>A<sup>d</sup></code> (kiểm tra đường đi ĐỘ DÀI ĐÚNG BẰNG d):</strong>
        <br><em>Tại sao nhân ma trận kề lại đếm được đường đi?</em> Xét công thức nhân ma trận <code>(A<sup>2</sup>)[i][j] = Σ A[i][k] · A[k][j]</code>. Tích <code>A[i][k]·A[k][j]</code> bằng 1 khi và chỉ khi <em>vừa có cung i→k vừa có cung k→j</em> — tức là đúng <strong>1 con đường độ dài 2</strong> đi qua trạm trung gian <code>k</code>! Cộng hết mọi <code>k</code> ra tổng số đường đi độ dài 2. Nhân tiếp với <code>A</code> ra <code>A<sup>3</sup></code> (độ dài 3), ..., <code>A<sup>d</sup></code> (độ dài <code>d</code>)!</li>
      <li><strong>Thuật toán Warshall xây dựng Ma trận đường đi <code>P</code> (có đường độ dài BẤT KỲ ≥ 1 hay không):</strong>
        <br>Thay vì tính nhiều lũy thừa, ta lần lượt cho phép đi nhờ qua đỉnh trung gian <code>k = 1, 2, ..., n</code>. Nếu đỉnh <code>i</code> đi được tới <code>k</code> (<code>P[i][k] == 1</code>), thì mọi nơi mà <code>k</code> đi tới được (hàng <code>k</code>), đỉnh <code>i</code> cũng sẽ đi tới được nhờ đi vòng qua <code>k</code>!
        <br><strong>→ Mẹo chạy tay siêu nhanh:</strong> Ở bước <code>k</code>, soi cột <code>k</code>; hàng <code>i</code> nào có số <code>1</code> thì lấy <strong>Hàng i = Hàng i OR Hàng k</strong>!</li>
      <li><strong>Thuật toán Dijkstra — Bảng chuẩn ET2100 <code>(d, p, k)</code>:</strong>
        <br><em>Tại sao mỗi bước lại dám chốt cứng (<code>k = T</code>) đỉnh <code>u</code> có <code>d[u]</code> nhỏ nhất?</em> Vì mọi cạnh đều có trọng số <strong>không âm (w ≥ 0)</strong>! Bất kỳ đường vòng nào đi qua một đỉnh chưa chốt khác <code>x</code> đều đã có sẵn <code>d[x] ≥ d[u]</code>, cộng thêm cạnh tiếp theo (≥ 0) thì <em>không thể nào ngắn hơn <code>d[u]</code></em>! Do đó <code>d[u]</code> chắc chắn đã tối ưu vĩnh viễn → ta chốt <code>k[u] = T</code> rồi dùng <code>u</code> để thử rút ngắn đường tới các hàng xóm chưa chốt của <code>u</code> (nếu <code>d[u] + w(u,v) &lt; d[v]</code> thì cập nhật cả <code>d[v]</code> VÀ <code>p[v] = u</code>!).</li>
    </ul>
    ${SVG_TOPO_DIJKSTRA}
  `,
  traps: `
    <ul>
      <li><strong>Khi nào Dijkstra SAI?</strong> Khi đồ thị có <strong>cạnh trọng số âm</strong> (vì lý luận "đi vòng chỉ làm dài thêm" bị phá vỡ → lúc đó phải dùng Bellman-Ford).</li>
      <li><strong>Nhầm "Độ dài đường đi" với "Trọng số đường đi":</strong> Đề cương ghi rõ <em>Độ dài đường đi = số lượng cung trên đường đi</em> (để phân biệt với bài ma trận <code>A<sup>d</sup></code>), còn Dijkstra tìm tổng trọng số nhỏ nhất!</li>
      <li><strong>Lỗi lập bảng Dijkstra <code>(d, p, k)</code>:</strong> Đỉnh nào đã chuyển <code>k = T</code> ở bước trước thì các dòng sau để trống (không cập nhật lại nữa!), và nhớ đổi luôn cột <code>p</code> mỗi khi giảm được cột <code>d</code>!</li>
    </ul>
  `,
  summaryHtml: `
    <table class="dsa-table full-width">
      <thead><tr><th class="left">Bài toán đồ thị</th><th>Thuật toán / Công cụ</th><th class="left">Điều kiện &amp; Lưu ý vàng</th></tr></thead>
      <tbody>
        <tr><td class="left">Duyệt rộng / sâu</td><td>BFS (Queue) / DFS (Stack)</td><td class="left">O(V+E) với DS kề; O(V<sup>2</sup>) với ma trận kề</td></tr>
        <tr><td class="left">Cây khung cực tiểu</td><td>Kruskal / Prim</td><td class="left">Đồ thị vô hướng liên thông; kết quả đúng n - 1 cạnh</td></tr>
        <tr><td class="left">Thứ tự Topo</td><td>Kahn (xóa deg<sup>-</sup> = 0)</td><td class="left">Chỉ tồn tại với đồ thị có hướng KHÔNG chu trình (DAG)</td></tr>
        <tr><td class="left">Có đường đi i → j?</td><td>Ma trận đường đi P (Warshall)</td><td class="left">Tra <code>P[i][j] == 1</code></td></tr>
        <tr><td class="left">Đường đi độ dài đúng d?</td><td>Ma trận lũy thừa A<sup>d</sup></td><td class="left">Tra <code>A<sup>d</sup>[i][j] &gt; 0</code> (nhân thường ra số đường!)</td></tr>
        <tr><td class="left">Đường ngắn nhất từ 1 đỉnh</td><td>Dijkstra bảng (d, p, k)</td><td class="left">Trọng số không âm (w ≥ 0); truy vết ngược theo mảng <code>p</code></td></tr>
      </tbody>
    </table>
  `
};
