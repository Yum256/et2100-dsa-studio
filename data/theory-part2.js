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

const SVG_GRAPH_REPR = `
<div class="svg-box">
<svg viewBox="0 0 680 218" width="680" height="218" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Panel 1: Concrete 4-vertex undirected weighted graph -->
  <text x="102" y="18" font-size="11.5" font-weight="800" fill="#4338ca" text-anchor="middle">Đồ thị vô hướng 4 đỉnh</text>
  <g stroke="#4338ca" stroke-width="2">
    <line x1="48" y1="62" x2="156" y2="62"/>
    <line x1="48" y1="62" x2="48" y2="156"/>
    <line x1="156" y1="62" x2="48" y2="156"/>
    <line x1="156" y1="62" x2="156" y2="156"/>
    <line x1="48" y1="156" x2="156" y2="156"/>
  </g>
  <!-- Edge weights -->
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="10.5" font-weight="800" text-anchor="middle">
    <rect x="91" y="45" width="22" height="15" rx="3" fill="#eef2ff"/><text x="102" y="56" fill="#4338ca">4</text>
    <rect x="24" y="101" width="20" height="15" rx="3" fill="#eef2ff"/><text x="34" y="112" fill="#4338ca">2</text>
    <rect x="92" y="99" width="20" height="15" rx="3" fill="#fef3c7"/><text x="102" y="110" fill="#b45309">1</text>
    <rect x="160" y="101" width="20" height="15" rx="3" fill="#eef2ff"/><text x="170" y="112" fill="#4338ca">5</text>
    <rect x="91" y="159" width="22" height="15" rx="3" fill="#eef2ff"/><text x="102" y="170" fill="#4338ca">8</text>
  </g>
  <g stroke="#4338ca" stroke-width="1.8" fill="#ffffff">
    <circle cx="48" cy="62" r="14"/><circle cx="156" cy="62" r="14"/>
    <circle cx="48" cy="156" r="14"/><circle cx="156" cy="156" r="14"/>
  </g>
  <g font-size="11.5" font-weight="800" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="48" y="62">A</text><text x="156" y="62">B</text>
    <text x="48" y="156">C</text><text x="156" y="156">D</text>
  </g>
  <text x="102" y="198" font-size="9.8" fill="#475569" text-anchor="middle">A không nối trực tiếp với D</text>

  <line x1="202" y1="14" x2="202" y2="204" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Panel 2: Weight Matrix C -->
  <text x="320" y="18" font-size="11.5" font-weight="800" fill="#0f766e" text-anchor="middle">1. Ma trận trọng số C (4×4)</text>
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="10.5" text-anchor="middle">
    <!-- Header row & col -->
    <rect x="224" y="34" width="192" height="24" rx="4" fill="#f1f5f9"/>
    <text x="278" y="50" font-weight="800" fill="#334155">A</text>
    <text x="316" y="50" font-weight="800" fill="#334155">B</text>
    <text x="354" y="50" font-weight="800" fill="#334155">C</text>
    <text x="392" y="50" font-weight="800" fill="#334155">D</text>

    <!-- Grid lines -->
    <g stroke="#cbd5e1" stroke-width="1">
      <rect x="224" y="34" width="192" height="140" rx="4" fill="none"/>
      <line x1="224" y1="58" x2="416" y2="58"/>
      <line x1="224" y1="87" x2="416" y2="87"/>
      <line x1="224" y1="116" x2="416" y2="116"/>
      <line x1="224" y1="145" x2="416" y2="145"/>
      <line x1="259" y1="34" x2="259" y2="174"/>
      <line x1="297" y1="34" x2="297" y2="174"/>
      <line x1="335" y1="34" x2="335" y2="174"/>
      <line x1="373" y1="34" x2="373" y2="174"/>
    </g>
    <!-- Highlight symmetric edge B-C = 1 -->
    <rect x="336" y="88" width="36" height="27" fill="#fef3c7"/>
    <rect x="298" y="117" width="36" height="27" fill="#fef3c7"/>

    <!-- Row A -->
    <text x="241" y="76" font-weight="800" fill="#334155">A</text>
    <text x="278" y="76" fill="#94a3b8">∞</text><text x="316" y="76" font-weight="700" fill="#0f766e">4</text><text x="354" y="76" font-weight="700" fill="#0f766e">2</text><text x="392" y="76" fill="#94a3b8">∞</text>
    <!-- Row B -->
    <text x="241" y="105" font-weight="800" fill="#334155">B</text>
    <text x="278" y="105" font-weight="700" fill="#0f766e">4</text><text x="316" y="105" fill="#94a3b8">∞</text><text x="354" y="105" font-weight="800" fill="#b45309">1</text><text x="392" y="105" font-weight="700" fill="#0f766e">5</text>
    <!-- Row C -->
    <text x="241" y="134" font-weight="800" fill="#334155">C</text>
    <text x="278" y="134" font-weight="700" fill="#0f766e">2</text><text x="316" y="134" font-weight="800" fill="#b45309">1</text><text x="354" y="134" fill="#94a3b8">∞</text><text x="392" y="134" font-weight="700" fill="#0f766e">8</text>
    <!-- Row D -->
    <text x="241" y="163" font-weight="800" fill="#334155">D</text>
    <text x="278" y="163" fill="#94a3b8">∞</text><text x="316" y="163" font-weight="700" fill="#0f766e">5</text><text x="354" y="163" font-weight="700" fill="#0f766e">8</text><text x="392" y="163" fill="#94a3b8">∞</text>
  </g>
  <text x="320" y="198" font-size="9.6" fill="#0f766e" font-weight="700" text-anchor="middle">Vô hướng → đối xứng: C[B][C] = C[C][B] = 1</text>

  <line x1="436" y1="14" x2="436" y2="204" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Panel 3: Adjacency List -->
  <text x="558" y="18" font-size="11.5" font-weight="800" fill="#b45309" text-anchor="middle">2. Danh sách kề (tiết kiệm RAM)</text>
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="10.2" font-weight="700">
    <!-- A -->
    <rect x="452" y="38" width="28" height="24" rx="4" fill="#eef2ff" stroke="#4338ca"/>
    <text x="466" y="54" fill="#4338ca" text-anchor="middle">A</text>
    <text x="488" y="54" fill="#64748b">→</text>
    <rect x="502" y="39" width="48" height="22" rx="4" fill="#ffffff" stroke="#0f766e"/><text x="526" y="54" fill="#0f172a" text-anchor="middle">B(4)</text>
    <text x="557" y="54" fill="#64748b">→</text>
    <rect x="570" y="39" width="48" height="22" rx="4" fill="#ffffff" stroke="#0f766e"/><text x="594" y="54" fill="#0f172a" text-anchor="middle">C(2)</text>

    <!-- B -->
    <rect x="452" y="72" width="28" height="24" rx="4" fill="#eef2ff" stroke="#4338ca"/>
    <text x="466" y="88" fill="#4338ca" text-anchor="middle">B</text>
    <text x="488" y="88" fill="#64748b">→</text>
    <rect x="502" y="73" width="44" height="22" rx="4" fill="#ffffff" stroke="#0f766e"/><text x="524" y="88" fill="#0f172a" text-anchor="middle">A(4)</text>
    <text x="552" y="88" fill="#64748b">→</text>
    <rect x="564" y="73" width="44" height="22" rx="4" fill="#fef3c7" stroke="#b45309"/><text x="586" y="88" fill="#b45309" text-anchor="middle">C(1)</text>
    <text x="614" y="88" fill="#64748b">→</text>
    <rect x="625" y="73" width="44" height="22" rx="4" fill="#ffffff" stroke="#0f766e"/><text x="647" y="88" fill="#0f172a" text-anchor="middle">D(5)</text>

    <!-- C -->
    <rect x="452" y="106" width="28" height="24" rx="4" fill="#eef2ff" stroke="#4338ca"/>
    <text x="466" y="122" fill="#4338ca" text-anchor="middle">C</text>
    <text x="488" y="122" fill="#64748b">→</text>
    <rect x="502" y="107" width="44" height="22" rx="4" fill="#ffffff" stroke="#0f766e"/><text x="524" y="122" fill="#0f172a" text-anchor="middle">A(2)</text>
    <text x="552" y="122" fill="#64748b">→</text>
    <rect x="564" y="107" width="44" height="22" rx="4" fill="#fef3c7" stroke="#b45309"/><text x="586" y="122" fill="#b45309" text-anchor="middle">B(1)</text>
    <text x="614" y="122" fill="#64748b">→</text>
    <rect x="625" y="107" width="44" height="22" rx="4" fill="#ffffff" stroke="#0f766e"/><text x="647" y="122" fill="#0f172a" text-anchor="middle">D(8)</text>

    <!-- D -->
    <rect x="452" y="140" width="28" height="24" rx="4" fill="#eef2ff" stroke="#4338ca"/>
    <text x="466" y="156" fill="#4338ca" text-anchor="middle">D</text>
    <text x="488" y="156" fill="#64748b">→</text>
    <rect x="502" y="141" width="48" height="22" rx="4" fill="#ffffff" stroke="#0f766e"/><text x="526" y="156" fill="#0f172a" text-anchor="middle">B(5)</text>
    <text x="557" y="156" fill="#64748b">→</text>
    <rect x="570" y="141" width="48" height="22" rx="4" fill="#ffffff" stroke="#0f766e"/><text x="594" y="156" fill="#0f172a" text-anchor="middle">C(8)</text>
  </g>
  <text x="558" y="198" font-size="9.6" fill="#475569" text-anchor="middle">Chỉ lưu hàng xóm thật → O(V + E), không tốn ô ∞</text>
</svg>
</div>`;

const SVG_TOPO_KAHN = `
<div class="svg-box">
<svg viewBox="0 0 660 192" width="660" height="192" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <text x="195" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Đồ thị môn học tiên quyết (DAG — 6 đỉnh)</text>
  <!-- Directed edges -->
  <g stroke="#64748b" stroke-width="1.8">
    <line x1="60" y1="98" x2="128" y2="58"/><line x1="60" y1="98" x2="128" y2="138"/>
    <line x1="158" y1="54" x2="226" y2="54"/>
    <line x1="158" y1="132" x2="226" y2="62"/>
    <line x1="158" y1="142" x2="226" y2="142"/>
    <line x1="256" y1="58" x2="322" y2="94"/>
    <line x1="256" y1="138" x2="322" y2="102"/>
  </g>
  <g fill="#64748b">
    <polygon points="131,56 123,57 127,63"/><polygon points="131,140 127,133 123,139"/>
    <polygon points="229,54 221,50 221,58"/><polygon points="229,59 221,62 227,67"/>
    <polygon points="229,142 221,138 221,146"/>
    <polygon points="325,96 317,93 320,100"/><polygon points="325,100 320,96 317,103"/>
  </g>
  <!-- Nodes colored by wave -->
  <circle cx="46" cy="98" r="15" fill="#0f766e" stroke="#0f766e" stroke-width="1.8"/>
  <circle cx="144" cy="54" r="15" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.6"/>
  <circle cx="144" cy="142" r="15" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.6"/>
  <circle cx="242" cy="54" r="15" fill="#eef2ff" stroke="#4338ca" stroke-width="1.6"/>
  <circle cx="242" cy="142" r="15" fill="#eef2ff" stroke="#4338ca" stroke-width="1.6"/>
  <circle cx="338" cy="98" r="15" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
  <g font-size="11.5" font-weight="800" text-anchor="middle" dominant-baseline="central">
    <text x="46" y="98" fill="#ffffff">1</text>
    <text x="144" y="54" fill="#0f172a">2</text><text x="144" y="142" fill="#0f172a">3</text>
    <text x="242" y="54" fill="#0f172a">4</text><text x="242" y="142" fill="#0f172a">5</text>
    <text x="338" y="98" fill="#0f172a">6</text>
  </g>
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="9.5" font-weight="700" text-anchor="middle">
    <text x="46" y="124" fill="#0f766e">vào=0</text>
    <text x="144" y="32" fill="#475569">vào=1</text><text x="144" y="168" fill="#475569">vào=1</text>
    <text x="242" y="32" fill="#475569">vào=2</text><text x="242" y="168" fill="#475569">vào=1</text>
    <text x="338" y="124" fill="#b45309">vào=2</text>
  </g>

  <line x1="382" y1="14" x2="382" y2="178" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: 3-step visual rule -->
  <text x="520" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Cách đếm &amp; bóc từng lớp</text>
  <rect x="400" y="32" width="244" height="142" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
  <g font-size="10.5" fill="#334155">
    <text x="414" y="53"><tspan font-weight="800" fill="#0f766e">B1.</tspan> Đếm mũi tên CHỈ VÀO từng đỉnh</text>
    <text x="434" y="68" font-size="9.8" fill="#64748b">(đó chính là bán bậc vào deg<tspan baseline-shift="super" font-size="8">-</tspan>)</text>
    <text x="414" y="91"><tspan font-weight="800" fill="#4338ca">B2.</tspan> Đỉnh nào deg<tspan baseline-shift="super" font-size="8">-</tspan> = 0 → cho vào Q</text>
    <text x="414" y="114"><tspan font-weight="800" fill="#b45309">B3.</tspan> Lấy u ra khỏi Q → ghi kết quả,</text>
    <text x="434" y="129" font-size="9.8" fill="#64748b">giảm deg<tspan baseline-shift="super" font-size="8">-</tspan> các đỉnh u trỏ tới đi 1!</text>
    <text x="414" y="156" font-weight="700" fill="#0f766e">Đợt xóa: 1 → 2, 3 → 4, 5 → 6</text>
  </g>
</svg>
</div>`;

const SVG_WARSHALL_DEMO = `
<div class="svg-box">
<svg viewBox="0 0 680 222" width="680" height="222" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Panel 1: 4-node DAG -->
  <text x="86" y="18" font-size="11.5" font-weight="800" fill="#4338ca" text-anchor="middle">Đồ thị có hướng</text>
  <g stroke="#4338ca" stroke-width="1.9">
    <line x1="48" y1="66" x2="112" y2="66"/>
    <line x1="126" y1="80" x2="126" y2="138"/>
    <line x1="115" y1="76" x2="50" y2="142"/>
    <line x1="56" y1="154" x2="112" y2="154"/>
  </g>
  <g fill="#4338ca">
    <polygon points="114,66 106,62 106,70"/>
    <polygon points="126,141 122,133 130,133"/>
    <polygon points="48,144 56,141 51,136"/>
    <polygon points="114,154 106,150 106,158"/>
  </g>
  <g stroke="#4338ca" stroke-width="1.8" fill="#eef2ff">
    <circle cx="38" cy="66" r="14"/><circle cx="126" cy="66" r="14"/>
    <circle cx="38" cy="154" r="14"/><circle cx="126" cy="154" r="14"/>
  </g>
  <g font-size="11.5" font-weight="800" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="38" y="66">1</text><text x="126" y="66">2</text>
    <text x="38" y="154">3</text><text x="126" y="154">4</text>
  </g>
  <text x="86" y="190" font-size="9.5" fill="#475569" text-anchor="middle">1→2, 2→3, 2→4, 3→4</text>
  <text x="86" y="205" font-size="9.5" font-weight="700" fill="#0f766e" text-anchor="middle">Đi nhờ qua 2: 1→3, 1→4!</text>

  <line x1="168" y1="14" x2="168" y2="210" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Panel 2: Matrix A = P(0) highlighting col 2 & row 2 -->
  <text x="288" y="18" font-size="11.5" font-weight="800" fill="#b45309" text-anchor="middle">Bước k = 2: Soi CỘT 2, OR với HÀNG 2</text>
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="10.5" text-anchor="middle">
    <!-- Highlight Column 2 (amber) and Row 2 (teal) -->
    <rect x="266" y="58" width="36" height="108" fill="#fef3c7" fill-opacity="0.7"/>
    <rect x="230" y="85" width="144" height="27" fill="#ccfbf1" fill-opacity="0.75"/>
    <rect x="194" y="34" width="180" height="24" fill="#f1f5f9"/>

    <g stroke="#cbd5e1" stroke-width="1" fill="none">
      <rect x="194" y="34" width="180" height="132" rx="4"/>
      <line x1="194" y1="58" x2="374" y2="58"/>
      <line x1="194" y1="85" x2="374" y2="85"/>
      <line x1="194" y1="112" x2="374" y2="112"/>
      <line x1="194" y1="139" x2="374" y2="139"/>
      <line x1="230" y1="34" x2="230" y2="166"/>
      <line x1="266" y1="34" x2="266" y2="166"/>
      <line x1="302" y1="34" x2="302" y2="166"/>
      <line x1="338" y1="34" x2="338" y2="166"/>
    </g>
    <!-- Headers -->
    <text x="212" y="50" font-weight="800" fill="#475569">A</text>
    <text x="248" y="50" font-weight="800" fill="#334155">1</text>
    <text x="284" y="50" font-weight="800" fill="#b45309">2*</text>
    <text x="320" y="50" font-weight="800" fill="#334155">3</text>
    <text x="356" y="50" font-weight="800" fill="#334155">4</text>
    <!-- Row 1 -->
    <text x="212" y="75" font-weight="800" fill="#b45309">1</text>
    <text x="248" y="75" fill="#64748b">0</text><text x="284" y="75" font-weight="800" fill="#b45309">1</text><text x="320" y="75" fill="#64748b">0</text><text x="356" y="75" fill="#64748b">0</text>
    <!-- Row 2 -->
    <text x="212" y="102" font-weight="800" fill="#0f766e">2*</text>
    <text x="248" y="102" fill="#0f766e">0</text><text x="284" y="102" fill="#0f766e">0</text><text x="320" y="102" font-weight="800" fill="#0f766e">1</text><text x="356" y="102" font-weight="800" fill="#0f766e">1</text>
    <!-- Row 3 -->
    <text x="212" y="129" font-weight="800" fill="#334155">3</text>
    <text x="248" y="129" fill="#64748b">0</text><text x="284" y="129" fill="#64748b">0</text><text x="320" y="129" fill="#64748b">0</text><text x="356" y="129" font-weight="700" fill="#0f172a">1</text>
    <!-- Row 4 -->
    <text x="212" y="156" font-weight="800" fill="#334155">4</text>
    <text x="248" y="156" fill="#64748b">0</text><text x="284" y="156" fill="#64748b">0</text><text x="320" y="156" fill="#64748b">0</text><text x="356" y="156" fill="#64748b">0</text>
  </g>
  <text x="284" y="186" font-size="9.6" font-weight="700" fill="#b45309" text-anchor="middle">Cột 2 có số 1 ở Hàng 1!</text>
  <text x="284" y="201" font-size="9.6" font-family="'Roboto Mono', Consolas, monospace" fill="#0f766e" text-anchor="middle">H1 = [0,1,0,0] OR [0,0,1,1]</text>

  <!-- Arrow -->
  <line x1="392" y1="100" x2="432" y2="100" stroke="#0f766e" stroke-width="2.2"/>
  <polygon points="437,100 429,95 429,105" fill="#0f766e"/>
  <text x="412" y="88" font-size="9.5" font-weight="800" fill="#0f766e" text-anchor="middle">OR</text>

  <!-- Panel 3: Resulting Path Matrix P -->
  <text x="556" y="18" font-size="11.5" font-weight="800" fill="#0f766e" text-anchor="middle">Ma trận đường đi P sau Warshall</text>
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="10.5" text-anchor="middle">
    <rect x="458" y="34" width="196" height="24" fill="#f1f5f9"/>
    <!-- Highlight newly discovered 1s at (1,3) and (1,4) -->
    <rect x="574" y="58" width="40" height="27" fill="#dcfce7"/>
    <rect x="614" y="58" width="40" height="27" fill="#dcfce7"/>

    <g stroke="#cbd5e1" stroke-width="1" fill="none">
      <rect x="458" y="34" width="196" height="132" rx="4"/>
      <line x1="458" y1="58" x2="654" y2="58"/>
      <line x1="458" y1="85" x2="654" y2="85"/>
      <line x1="458" y1="112" x2="654" y2="112"/>
      <line x1="458" y1="139" x2="654" y2="139"/>
      <line x1="494" y1="34" x2="494" y2="166"/>
      <line x1="534" y1="34" x2="534" y2="166"/>
      <line x1="574" y1="34" x2="574" y2="166"/>
      <line x1="614" y1="34" x2="614" y2="166"/>
    </g>
    <text x="476" y="50" font-weight="800" fill="#0f766e">P</text>
    <text x="514" y="50" font-weight="800" fill="#334155">1</text><text x="554" y="50" font-weight="800" fill="#334155">2</text><text x="594" y="50" font-weight="800" fill="#334155">3</text><text x="634" y="50" font-weight="800" fill="#334155">4</text>
    <!-- Row 1 -->
    <text x="476" y="75" font-weight="800" fill="#0f766e">1</text>
    <text x="514" y="75" fill="#64748b">0</text><text x="554" y="75" font-weight="700" fill="#0f172a">1</text><text x="594" y="75" font-weight="800" fill="#15803d">1*</text><text x="634" y="75" font-weight="800" fill="#15803d">1*</text>
    <!-- Row 2 -->
    <text x="476" y="102" font-weight="800" fill="#334155">2</text>
    <text x="514" y="102" fill="#64748b">0</text><text x="554" y="102" fill="#64748b">0</text><text x="594" y="102" font-weight="700" fill="#0f172a">1</text><text x="634" y="102" font-weight="700" fill="#0f172a">1</text>
    <!-- Row 3 -->
    <text x="476" y="129" font-weight="800" fill="#334155">3</text>
    <text x="514" y="129" fill="#64748b">0</text><text x="554" y="129" fill="#64748b">0</text><text x="594" y="129" fill="#64748b">0</text><text x="634" y="129" font-weight="700" fill="#0f172a">1</text>
    <!-- Row 4 -->
    <text x="476" y="156" font-weight="800" fill="#334155">4</text>
    <text x="514" y="156" fill="#64748b">0</text><text x="554" y="156" fill="#64748b">0</text><text x="594" y="156" fill="#64748b">0</text><text x="634" y="156" fill="#64748b">0</text>
  </g>
  <text x="556" y="186" font-size="9.6" font-weight="700" fill="#15803d" text-anchor="middle">P[1][4] = 1 → Có đường 1 → 4!</text>
  <text x="556" y="201" font-size="9.6" fill="#b91c1c" text-anchor="middle">P[4][1] = 0 → KHÔNG có đường 4 → 1</text>
</svg>
</div>`;

const SVG_DIJKSTRA_4NODE = `
<div class="svg-box">
<svg viewBox="0 0 680 218" width="680" height="218" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Left: 4-vertex Dijkstra demo graph -->
  <text x="155" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Đồ thị mẫu Dijkstra (xuất phát từ A)</text>
  <!-- Non-shortest edges -->
  <line x1="64" y1="108" x2="156" y2="164" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
  <line x1="156" y1="54" x2="252" y2="108" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
  <!-- Shortest-path tree edges A->B->C->D -->
  <g stroke="#0f766e" stroke-width="3">
    <line x1="64" y1="108" x2="156" y2="54"/>
    <line x1="156" y1="54" x2="156" y2="164"/>
    <line x1="156" y1="164" x2="252" y2="108"/>
  </g>
  <!-- Edge weights -->
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="11" font-weight="800" text-anchor="middle">
    <rect x="94" y="64" width="24" height="17" rx="4" fill="#ccfbf1"/><text x="106" y="76" fill="#0f766e">2</text>
    <rect x="94" y="136" width="24" height="17" rx="4" fill="#f1f5f9"/><text x="106" y="148" fill="#64748b">5</text>
    <rect x="163" y="100" width="24" height="17" rx="4" fill="#ccfbf1"/><text x="175" y="112" fill="#0f766e">1</text>
    <rect x="198" y="64" width="24" height="17" rx="4" fill="#f1f5f9"/><text x="210" y="76" fill="#64748b">6</text>
    <rect x="198" y="136" width="24" height="17" rx="4" fill="#ccfbf1"/><text x="210" y="148" fill="#0f766e">3</text>
  </g>
  <!-- Nodes -->
  <circle cx="64" cy="108" r="16" fill="#4338ca" stroke="#3730a3" stroke-width="2"/>
  <circle cx="156" cy="54" r="16" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
  <circle cx="156" cy="164" r="16" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
  <circle cx="252" cy="108" r="16" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
  <g font-size="12" font-weight="800" text-anchor="middle" dominant-baseline="central">
    <text x="64" y="108" fill="#ffffff">A</text>
    <text x="156" y="54" fill="#0f172a">B</text>
    <text x="156" y="164" fill="#0f172a">C</text>
    <text x="252" y="108" fill="#b45309">D</text>
  </g>
  <text x="155" y="200" font-size="10.2" font-weight="700" fill="#0f766e" text-anchor="middle">Đi vòng A → B → C → D (= 6) rẻ hơn đi thẳng!</text>

  <line x1="308" y1="14" x2="308" y2="206" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Decoding (d, p, k) -->
  <text x="494" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Giải mã bộ 3 cột (d, p, k) trong đề ET2100</text>
  <g font-size="10.8">
    <rect x="328" y="32" width="334" height="44" rx="8" fill="#eef2ff" stroke="#c7d2fe"/>
    <text x="342" y="50" font-weight="800" fill="#4338ca">d (distance)</text>
    <text x="430" y="50" fill="#334155">= Tổng khoảng cách ngắn nhất tạm biết từ A.</text>
    <text x="342" y="67" font-size="9.8" fill="#64748b">Ban đầu: đỉnh xuất phát A = 0, mọi đỉnh khác = ∞.</text>

    <rect x="328" y="84" width="334" height="44" rx="8" fill="#fffbeb" stroke="#fde68a"/>
    <text x="342" y="102" font-weight="800" fill="#b45309">p (previous)</text>
    <text x="430" y="102" fill="#334155">= Đỉnh đứng NGAY TRƯỚC để đi tới đỉnh này.</text>
    <text x="342" y="119" font-size="9.8" fill="#64748b">Cứ cập nhật được d nhỏ hơn là phải đổi luôn p = đỉnh vừa chốt!</text>

    <rect x="328" y="136" width="334" height="44" rx="8" fill="#f0fdfa" stroke="#99f6e4"/>
    <text x="342" y="154" font-weight="800" fill="#0f766e">k (known)</text>
    <text x="430" y="154" fill="#334155">= Trạng thái chốt: F (chưa chốt) / T (đã chốt).</text>
    <text x="342" y="171" font-size="9.8" fill="#0f766e">Đã chuyển sang T ở bước nào → các dòng dưới BỎ TRỐNG (—)!</text>
  </g>
  <text x="494" y="200" font-size="10.2" font-weight="700" fill="#4338ca" text-anchor="middle">Lặp: Chọn d nhỏ nhất (k=F) → Chốt T → Thư giãn hàng xóm!</text>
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
    <p><strong>Đồ thị G = (V, E) là gì cho dễ hình dung?</strong> Hãy nghĩ đơn giản nó là một <strong>tấm bản đồ</strong>: các <strong>đỉnh (V)</strong> là các địa điểm (nhà, trường, ngã tư), còn các <strong>cạnh/cung (E)</strong> là các con đường nối giữa chúng (có thể 2 chiều = <em>vô hướng</em>, hoặc 1 chiều = <em>có hướng</em>; có ghi chiều dài/giá tiền = <em>có trọng số</em>).</p>
    <p><strong>Tin vui khi ôn thi ET2100:</strong> Đề cương <strong>KHÔNG yêu cầu viết code C phần Đồ thị</strong> — bạn chỉ cần hiểu bản chất và biết <strong>cách kẻ đúng 6 mẫu bảng chạy tay</strong> dưới đây là ăn trọn điểm cả trắc nghiệm lẫn tự luận!</p>
  `,
  mechanics: `
    <h4>1. Cách lưu đồ thị thành Ma trận &amp; Danh sách kề (Nhìn hình → Viết bảng)</h4>
    <p>Để máy tính hiểu được tấm bản đồ, ta đổi hình vẽ thành bảng số (Ma trận) hoặc danh sách hàng xóm (Danh sách kề):</p>
    ${SVG_GRAPH_REPR}
    <ul>
      <li><strong>Ma trận đỉnh kề A (0 và 1):</strong> Dùng cho đồ thị <em>không trọng số</em> — có cạnh nối <code>i</code> và <code>j</code> thì điền <code>1</code>, không có điền <code>0</code>. Hỏi "<code>u</code> có nối <code>v</code> không?" tra 1 ô <code>A[u][v]</code> ra ngay trong <strong>O(1)</strong>.</li>
      <li><strong>Ma trận trọng số C (ghi w và ∞):</strong> Giống hệt ma trận trên nhưng thay số <code>1</code> bằng trọng số cạnh <code>w(i, j)</code>, không có cạnh ghi <code>∞</code> (hoặc <code>θ</code> trong đề ET2100). Nếu đồ thị <em>vô hướng</em>, ma trận luôn <strong>đối xứng</strong> qua đường chéo chính (<code>C[i][j] = C[j][i]</code>).</li>
      <li><strong>Danh sách kề (Adjacency List):</strong> Mỗi đỉnh giữ 1 DSLK chỉ liệt kê đúng các hàng xóm nối trực tiếp với nó → tốn <strong>O(V + E)</strong> bộ nhớ (cực tiết kiệm cho <em>đồ thị thưa</em>, tránh lãng phí hàng triệu ô <code>0</code> / <code>∞</code> của ma trận <strong>O(V<sup>2</sup>)</strong>).</li>
    </ul>

    <h4>2. Duyệt BFS &amp; DFS — Cách kẻ bảng Queue / Stack không bao giờ nhầm thứ tự</h4>
    ${SVG_BFS_VS_DFS}
    <p><strong>Ví dụ chạy tay trên đúng đồ thị 5 đỉnh ở hình trên</strong> (<code>A</code> nối <code>B, C</code>; <code>B</code> nối <code>D</code>; <code>C</code> nối <code>E</code>; bắt đầu từ <code>A</code>, ưu tiên chữ cái nhỏ trước):</p>
    <div class="table-scroll">
      <table class="dsa-table full-width compact">
        <thead>
          <tr><th>Bước</th><th>BFS — Lấy ở ĐẦU Queue</th><th class="left">Hàng xóm chưa thăm → đẩy CUỐI Queue</th><th>Queue sau bước</th><th class="left">Thứ tự thăm BFS</th></tr>
        </thead>
        <tbody>
          <tr><td>0</td><td>Khởi tạo tại <strong>A</strong></td><td class="left">Đánh dấu đã thăm A, đẩy A vào Queue</td><td><code>[A]</code></td><td class="left">A</td></tr>
          <tr><td>1</td><td class="fixed-cell">Lấy <strong>A</strong></td><td class="left">Kề A có <strong>B, C</strong> → đánh dấu &amp; đẩy cuối</td><td><code>[B, C]</code></td><td class="left">A, B, C</td></tr>
          <tr><td>2</td><td class="fixed-cell">Lấy <strong>B</strong></td><td class="left">Kề B còn <strong>D</strong> → đánh dấu &amp; đẩy cuối</td><td><code>[C, D]</code></td><td class="left">A, B, C, D</td></tr>
          <tr><td>3</td><td class="fixed-cell">Lấy <strong>C</strong></td><td class="left">Kề C còn <strong>E</strong> → đánh dấu &amp; đẩy cuối</td><td><code>[D, E]</code></td><td class="left">A, B, C, D, E</td></tr>
          <tr><td>4–5</td><td>Lấy D, rồi E</td><td class="left">Không còn hàng xóm mới → Queue rỗng (Dừng!)</td><td><code>[]</code></td><td class="left"><strong>A → B → C → D → E</strong></td></tr>
        </tbody>
      </table>
    </div>
    <div class="step-guide">
      <div class="step-guide-title">Mẹo chạy tay nhanh DFS (không cần kẻ bảng dài):</div>
      <ul>
        <li>Từ đỉnh đang đứng, cứ nhảy ngay sang <strong>1 hàng xóm chưa thăm nhỏ nhất</strong> (A→Z hoặc 1→n): <code>A → B → D</code>.</li>
        <li>Tới <code>D</code> hết đường (cụt) → <strong>lùi lại <code>B</code></strong> (hết hàng xóm) → <strong>lùi lại <code>A</code></strong> (còn <code>C</code> chưa thăm!) → đi tiếp <code>C → E</code>. Kết quả DFS: <strong><code>A → B → D → C → E</code></strong>!</li>
        <li><strong>Nhớ bản chất:</strong> BFS dùng <strong>Queue</strong> (loang theo lớp → tìm đường <em>ít cạnh nhất</em>); DFS dùng <strong>Stack / Đệ quy</strong> (đâm sâu kịch đường rồi quay lui).</li>
      </ul>
    </div>

    <h4>3. Cây khung cực tiểu (MST) — Cách lập bảng Kruskal &amp; bảng Prim</h4>
    <p><strong>Hình dung đời thực:</strong> Cần kéo dây cáp nối thông <strong>tất cả <code>n</code> đỉnh</strong> với tổng chiều dài dây nhỏ nhất (không tạo vòng tròn thừa → kết quả luôn có đúng <strong><code>n - 1</code> cạnh</strong>). Xem đồ thị 5 đỉnh (<code>n = 5</code> → cần chọn đúng <code>4</code> cạnh) dưới đây:</p>
    ${SVG_MST_KRUSKAL_PRIM}

    <p><strong>Cách lập bảng Kruskal (3 bước cố định):</strong> (1) Xếp toàn bộ cạnh theo trọng số <em>tăng dần</em>; (2) Xét từng dòng — nếu thêm cạnh đó <em>không tạo chu trình</em> với các cạnh đã chọn thì <strong>CHỌN</strong>, ngược lại <strong>BỎ</strong>; (3) Đủ <code>n - 1 = 4</code> cạnh thì dừng ngay!</p>
    <div class="table-scroll">
      <table class="dsa-table full-width compact">
        <thead>
          <tr><th>STT</th><th>Cạnh xét</th><th>Trọng số</th><th>Tạo chu trình?</th><th>Quyết định</th><th>Số cạnh đã chọn</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td><strong>B – C</strong></td><td>1</td><td>Không</td><td class="fixed-cell">CHỌN</td><td>1 / 4</td></tr>
          <tr><td>2</td><td><strong>A – B</strong></td><td>2</td><td>Không</td><td class="fixed-cell">CHỌN</td><td>2 / 4</td></tr>
          <tr><td>3</td><td><strong>D – E</strong></td><td>2</td><td>Không</td><td class="fixed-cell">CHỌN</td><td>3 / 4</td></tr>
          <tr><td>4</td><td><strong>C – D</strong></td><td>3</td><td>Không</td><td class="fixed-cell">CHỌN</td><td class="fixed-cell">4 / 4 (Đủ → Dừng!)</td></tr>
          <tr><td>5</td><td>A – D</td><td>4</td><td>Có (A-B-C-D-A)</td><td class="warn-cell">BỎ</td><td class="muted-cell">—</td></tr>
          <tr><td>6</td><td>B – D</td><td>5</td><td>Có (B-C-D-B)</td><td class="warn-cell">BỎ</td><td class="muted-cell">—</td></tr>
        </tbody>
      </table>
    </div>

    <p><strong>Cách lập bảng Prim (loang dần từ đỉnh <code>A</code>):</strong> Mỗi bước liệt kê mọi cạnh nối từ <em>vùng đã phủ</em> ra <em>đỉnh bên ngoài</em>, rồi nhặt cạnh rẻ nhất kéo đỉnh đó vào vùng:</p>
    <div class="table-scroll">
      <table class="dsa-table full-width compact">
        <thead>
          <tr><th>Bước</th><th class="left">Tập đỉnh đã phủ (V<sub>T</sub>)</th><th class="left">Các cạnh nối từ V<sub>T</sub> ra đỉnh ngoài</th><th>Chọn cạnh rẻ nhất</th><th>Tổng trọng số</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td class="left">{A}</td><td class="left">A–B(2), A–D(4)</td><td class="fixed-cell">A–B (2) → thêm B</td><td>2</td></tr>
          <tr><td>2</td><td class="left">{A, B}</td><td class="left"><strong>B–C(1)</strong>, A–D(4), B–D(5)</td><td class="fixed-cell">B–C (1) → thêm C</td><td>3</td></tr>
          <tr><td>3</td><td class="left">{A, B, C}</td><td class="left"><strong>C–D(3)</strong>, A–D(4), B–D(5)</td><td class="fixed-cell">C–D (3) → thêm D</td><td>6</td></tr>
          <tr><td>4</td><td class="left">{A, B, C, D}</td><td class="left"><strong>D–E(2)</strong></td><td class="fixed-cell">D–E (2) → thêm E</td><td class="fixed-cell"><strong>8 (Đủ 5 đỉnh!)</strong></td></tr>
        </tbody>
      </table>
    </div>

    <h4>4. Sắp xếp Topo (Thuật toán Kahn) — Cách kẻ bảng đếm bán bậc vào <code>deg<sup>-</sup></code></h4>
    <p><strong>Hình dung:</strong> Xếp lịch học các môn có điều kiện tiên quyết (mũi tên <code>u → v</code> nghĩa là phải học <code>u</code> trước <code>v</code>). Môn nào có <strong><code>deg<sup>-</sup> = 0</code></strong> (không bị mũi tên nào chĩa vào) thì học trước, học xong xóa nó đi rồi trừ 1 ở các môn đứng sau nó:</p>
    ${SVG_TOPO_KAHN}
    <div class="table-scroll">
      <table class="dsa-table full-width compact">
        <thead>
          <tr><th>Bước</th><th>Xóa đỉnh</th><th>deg<sup>-</sup>(1)</th><th>deg<sup>-</sup>(2)</th><th>deg<sup>-</sup>(3)</th><th>deg<sup>-</sup>(4)</th><th>deg<sup>-</sup>(5)</th><th>deg<sup>-</sup>(6)</th><th>Hàng đợi Q</th><th class="left">Kết quả Topo</th></tr>
        </thead>
        <tbody>
          <tr><td>Khởi tạo</td><td class="muted-cell">—</td><td class="hl-cell">0</td><td>1</td><td>1</td><td>2</td><td>1</td><td>2</td><td><code>[1]</code></td><td class="left">(rỗng)</td></tr>
          <tr><td>1</td><td class="fixed-cell"><strong>1</strong> (trỏ 2,3)</td><td class="muted-cell">—</td><td class="warn-cell">0</td><td class="warn-cell">0</td><td>2</td><td>1</td><td>2</td><td><code>[2, 3]</code></td><td class="left">1</td></tr>
          <tr><td>2</td><td class="fixed-cell"><strong>2</strong> (trỏ 4)</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td>0</td><td class="warn-cell">1</td><td>1</td><td>2</td><td><code>[3]</code></td><td class="left">1, 2</td></tr>
          <tr><td>3</td><td class="fixed-cell"><strong>3</strong> (trỏ 4,5)</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="warn-cell">0</td><td class="warn-cell">0</td><td>2</td><td><code>[4, 5]</code></td><td class="left">1, 2, 3</td></tr>
          <tr><td>4</td><td class="fixed-cell"><strong>4</strong> (trỏ 6)</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td>0</td><td class="warn-cell">1</td><td><code>[5]</code></td><td class="left">1, 2, 3, 4</td></tr>
          <tr><td>5</td><td class="fixed-cell"><strong>5</strong> (trỏ 6)</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="warn-cell">0</td><td><code>[6]</code></td><td class="left">1, 2, 3, 4, 5</td></tr>
          <tr><td>6</td><td class="fixed-cell"><strong>6</strong></td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td><td><code>[]</code></td><td class="left"><strong>1, 2, 3, 4, 5, 6</strong></td></tr>
        </tbody>
      </table>
    </div>
    <p><em>Lưu ý:</em> Nếu đang chạy mà <code>Q</code> rỗng trong khi vẫn còn đỉnh chưa xóa (không có đỉnh nào tụt về <code>0</code>) → đồ thị <strong>có chu trình</strong> → <strong>KHÔNG có thứ tự Topo</strong>!</p>

    <h4>5. Ma trận đường đi <code>P</code> (Warshall) &amp; Đếm đường độ dài <code>d</code> (<code>A<sup>d</sup></code>)</h4>
    <p>Đừng nhầm 2 câu hỏi này: <strong>Warshall <code>P</code></strong> hỏi <em>"Có đi được từ i → j (qua bao nhiêu cạnh cũng được) không?"</em>, còn <strong>lũy thừa <code>A<sup>d</sup></code></strong> hỏi <em>"Có mấy đường đi từ i → j dùng ĐÚNG <code>d</code> cạnh?"</em></p>
    ${SVG_WARSHALL_DEMO}
    <div class="step-guide">
      <div class="step-guide-title">Công thức bấm tay Warshall trong 30 giây (không cần học thuộc vòng for!):</div>
      <ol>
        <li>Chép nguyên ma trận đỉnh kề <code>A</code> làm bảng khởi đầu <code>P<sup>(0)</sup></code>.</li>
        <li>Cho <code>k</code> chạy lần lượt từ <code>1 → n</code> (ứng với việc cho phép đi nhờ qua đỉnh trung gian <code>k</code>):
          <br>• <strong>Soi CỘT <code>k</code></strong> xem những hàng <code>i</code> nào đang có số <code>1</code> (tức là đỉnh <code>i</code> đi tới được <code>k</code>).
          <br>• Với mỗi hàng <code>i</code> tìm được, cập nhật: <strong><code>Hàng i = Hàng i OR Hàng k</code></strong> (hễ ô nào trên Hàng <code>k</code> là <code>1</code> thì chép số <code>1</code> lên Hàng <code>i</code> ở đúng cột đó!).</li>
        <li>Ví dụ ở hình trên: tại <code>k = 2</code>, cột 2 chỉ có số <code>1</code> ở <strong>Hàng 1</strong> → lấy <code>Hàng 1 [0,1,0,0] OR Hàng 2 [0,0,1,1] = [0,1,1,1]</code> → xuất hiện ngay đường <code>1→3</code> và <code>1→4</code>!</li>
      </ol>
    </div>
    <p><strong>Còn nhân ma trận <code>A<sup>2</sup></code> (độ dài đúng bằng 2):</strong> Lấy <strong>Hàng <code>i</code> nhân vô hướng với Cột <code>j</code></strong> như đại số tuyến tính: <code>(A<sup>2</sup>)[1][4] = 0·0 + 1·1 + 0·1 + 0·0 = 1</code> → có đúng <strong>1 đường độ dài 2</strong> từ <code>1 → 4</code> (chính là <code>1 → 2 → 4</code>)! Nhân tiếp <code>A<sup>3</sup> = A<sup>2</sup> × A</code> ra số đường đi độ dài 3.</p>

    <h4>6. Cầm tay chỉ việc lập bảng Dijkstra <code>(d, p, k)</code> chuẩn ET2100 Bách Khoa (RẤT HAY THI!)</h4>
    <p>Hãy xem <strong>đồ thị nhỏ 4 đỉnh <code>A, B, C, D</code></strong> dưới đây. Ta cần tìm đường đi ngắn nhất từ <strong><code>A</code></strong> tới tất cả các đỉnh còn lại bằng bảng 3 cột <code>(d, p, k)</code> cho mỗi đỉnh:</p>
    ${SVG_DIJKSTRA_4NODE}

    <div class="table-legend">
      <span class="table-legend-item"><span class="legend-swatch fixed"></span><strong>Ô xanh lá:</strong> Đỉnh vừa được chốt cứng (<code>k = T</code>) ở bước này</span>
      <span class="table-legend-item"><span class="legend-swatch warn"></span><strong>Ô vàng:</strong> Giá trị <code>(d, p)</code> vừa được cập nhật ngắn hơn!</span>
      <span class="table-legend-item"><span class="legend-swatch"></span><strong>Dấu <code>—</code>:</strong> Đỉnh đã chốt ở bước trước → để trống, không xét nữa</span>
    </div>

    <div class="table-scroll">
      <table class="dsa-table full-width compact">
        <thead>
          <tr>
            <th rowspan="2">Bước</th>
            <th colspan="3">Đỉnh A</th>
            <th colspan="3">Đỉnh B</th>
            <th colspan="3">Đỉnh C</th>
            <th colspan="3">Đỉnh D</th>
          </tr>
          <tr>
            <th>d</th><th>p</th><th>k</th>
            <th>d</th><th>p</th><th>k</th>
            <th>d</th><th>p</th><th>k</th>
            <th>d</th><th>p</th><th>k</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Khởi tạo</th>
            <td class="hl-cell">0</td><td>-</td><td>F</td>
            <td>∞</td><td>-</td><td>F</td>
            <td>∞</td><td>-</td><td>F</td>
            <td>∞</td><td>-</td><td>F</td>
          </tr>
          <tr>
            <th>Bước 1<br><small>(Chốt A)</small></th>
            <td class="fixed-cell">0</td><td class="fixed-cell">-</td><td class="fixed-cell">T</td>
            <td class="warn-cell">2</td><td class="warn-cell">A</td><td>F</td>
            <td class="warn-cell">5</td><td class="warn-cell">A</td><td>F</td>
            <td>∞</td><td>-</td><td>F</td>
          </tr>
          <tr>
            <th>Bước 2<br><small>(Chốt B)</small></th>
            <td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td>
            <td class="fixed-cell">2</td><td class="fixed-cell">A</td><td class="fixed-cell">T</td>
            <td class="warn-cell">3</td><td class="warn-cell">B</td><td>F</td>
            <td class="warn-cell">8</td><td class="warn-cell">B</td><td>F</td>
          </tr>
          <tr>
            <th>Bước 3<br><small>(Chốt C)</small></th>
            <td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td>
            <td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td>
            <td class="fixed-cell">3</td><td class="fixed-cell">B</td><td class="fixed-cell">T</td>
            <td class="warn-cell">6</td><td class="warn-cell">C</td><td>F</td>
          </tr>
          <tr>
            <th>Bước 4<br><small>(Chốt D)</small></th>
            <td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td>
            <td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td>
            <td class="muted-cell">—</td><td class="muted-cell">—</td><td class="muted-cell">—</td>
            <td class="fixed-cell">6</td><td class="fixed-cell">C</td><td class="fixed-cell">T</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="step-guide">
      <div class="step-guide-title">Đọc từng dòng để hiểu 100% cách điền bảng Dijkstra bằng tay:</div>
      <ol>
        <li><strong>Dòng Khởi tạo (luôn giống nhau mọi bài!):</strong> Đỉnh xuất phát <strong><code>A</code></strong> điền <code>(0, -, F)</code>; tất cả đỉnh khác điền <code>(∞, -, F)</code>.</li>
        <li><strong>Bước 1:</strong> So tất cả đỉnh còn <code>k = F</code> ở dòng trên: nhỏ nhất là <strong><code>A (d = 0)</code></strong> → đổi <code>A</code> thành <code>(0, -, T)</code> (tô xanh!). Giờ nhìn các hàng xóm nối trực tiếp với <code>A</code>:
          <br>• Tới <code>B</code>: <code>0 + 2 = 2 &lt; ∞</code> → điền <code>(2, A, F)</code>.
          <br>• Tới <code>C</code>: <code>0 + 5 = 5 &lt; ∞</code> → điền <code>(5, A, F)</code>.
          <br>• <code>D</code> không nối với <code>A</code> → chép y nguyên <code>(∞, -, F)</code> xuống.</li>
        <li><strong>Bước 2:</strong> Bỏ trống cột <code>A</code> (vì đã <code>T</code>!). So các đỉnh còn <code>F</code>: <code>B=2, C=5, D=∞</code> → nhỏ nhất là <strong><code>B (d = 2)</code></strong> → chốt <code>B</code> thành <code>(2, A, T)</code>. Xét các hàng xóm còn <code>F</code> của <code>B</code>:
          <br>• Tới <code>C</code> (cạnh <code>w=1</code>): đi qua <code>B</code> tốn <code>2 + 1 = 3</code>, <strong>rẻ hơn số cũ <code>5</code></strong> → <strong>GHI ĐÈ</strong> <code>(5, A)</code> thành <code>(3, B, F)</code>!
          <br>• Tới <code>D</code> (cạnh <code>w=6</code>): <code>2 + 6 = 8 &lt; ∞</code> → điền <code>(8, B, F)</code>.</li>
        <li><strong>Bước 3:</strong> Bỏ trống <code>A, B</code>. So <code>C=3</code> và <code>D=8</code> → nhỏ nhất là <strong><code>C (d = 3)</code></strong> → chốt <code>C</code> thành <code>(3, B, T)</code>. Hàng xóm còn <code>F</code> của <code>C</code> là <code>D (w=3)</code>:
          <br>• Đi qua <code>C</code> tốn <code>3 + 3 = 6</code>, <strong>rẻ hơn số cũ <code>8</code></strong> → <strong>GHI ĐÈ</strong> <code>(8, B)</code> thành <code>(6, C, F)</code>!</li>
        <li><strong>Bước 4:</strong> Còn mỗi <code>D (d = 6)</code> → chốt <code>D</code> thành <code>(6, C, T)</code> → Hết đỉnh <code>F</code>, kết thúc!</li>
        <li><strong>Cách đọc kết quả đường đi từ bảng (lần ngược theo cột <code>p</code> ở các ô xanh đã chốt):</strong>
          <br>• Muốn tìm đường <code>A → D</code>: ô chốt <code>D</code> ghi <code>d = 6, p = C</code> ← ô chốt <code>C</code> ghi <code>p = B</code> ← ô chốt <code>B</code> ghi <code>p = A</code> → Đọc ngược lại thành: <strong><code>A → B → C → D</code> (tổng khoảng cách = 6)</strong>!
          <br><em>(Khi đã quen cách lập bảng 4 đỉnh này, bấm nút <strong>"Luyện Tự luận"</strong> bên dưới để thử sức ngay bài Dijkstra 6 đỉnh đề ET2100 thật!)</em></li>
      </ol>
    </div>
  `,
  traps: `
    <ul>
      <li><strong>Khi nào Dijkstra SAI?</strong> Khi đồ thị có <strong>cạnh trọng số âm</strong> (vì giả thuyết "đi vòng qua đỉnh khác chỉ làm tổng dài thêm" bị phá vỡ → khi có cạnh âm phải dùng Bellman-Ford).</li>
      <li><strong>Nhầm "Độ dài đường đi" với "Trọng số đường đi":</strong> Đề cương ghi rõ <em>Độ dài đường đi = số lượng cung trên đường đi</em> (dùng cho bài ma trận <code>A<sup>d</sup></code>), còn Dijkstra tìm tổng trọng số nhỏ nhất!</li>
      <li><strong>3 lỗi mất điểm oan khi lập bảng Dijkstra <code>(d, p, k)</code>:</strong> (1) Quên bỏ trống cột của đỉnh đã chốt <code>k = T</code> ở các dòng sau; (2) Cập nhật giảm <code>d</code> nhưng quên đổi luôn đỉnh đi trước <code>p</code>; (3) Ghi nhầm kết quả đường đi bị ngược chiều thay vì đảo lại từ đỉnh xuất phát!</li>
    </ul>
  `,
  summaryHtml: `
    <table class="dsa-table full-width">
      <thead><tr><th class="left">Bài toán đồ thị</th><th>Thuật toán / Mẫu bảng</th><th class="left">Quy tắc nhớ nhanh 1 dòng</th></tr></thead>
      <tbody>
        <tr><td class="left">Duyệt rộng / sâu</td><td>BFS (Queue) / DFS (Stack)</td><td class="left">BFS lấy đầu hàng đợi (loang lớp); DFS nhảy sâu kịch đường rồi lùi</td></tr>
        <tr><td class="left">Cây khung cực tiểu</td><td>Bảng Kruskal / Bảng Prim</td><td class="left">Kruskal xếp cạnh tăng dần tránh chu trình; Prim loang cầu rẻ nhất từ 1 đỉnh (đủ n-1 cạnh)</td></tr>
        <tr><td class="left">Thứ tự Topo</td><td>Bảng Kahn (đếm <code>deg<sup>-</sup></code>)</td><td class="left">Xóa dần đỉnh có <code>deg<sup>-</sup> = 0</code> rồi trừ 1 ở hàng xóm (chỉ tồn tại với DAG)</td></tr>
        <tr><td class="left">Có đường đi i → j?</td><td>Ma trận <code>P</code> (Warshall)</td><td class="left">k = 1..n: soi CỘT k, dòng nào có 1 thì lấy Hàng i = Hàng i OR Hàng k</td></tr>
        <tr><td class="left">Đường đi độ dài đúng d?</td><td>Ma trận lũy thừa <code>A<sup>d</sup></code></td><td class="left">Nhân ma trận thường (Hàng × Cột); ô <code>A<sup>d</sup>[i][j]</code> là số đường độ dài đúng d</td></tr>
        <tr><td class="left">Đường ngắn nhất từ 1 đỉnh</td><td>Bảng Dijkstra <code>(d, p, k)</code></td><td class="left">w ≥ 0; mỗi bước chọn d nhỏ nhất (k=F) → chốt T → thư giãn hàng xóm → lần ngược p</td></tr>
      </tbody>
    </table>
  `
};
