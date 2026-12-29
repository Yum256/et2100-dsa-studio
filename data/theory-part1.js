// Sổ tay Lý thuyết hiểu bản chất — Phần 1 (Chuyên đề 1 → 5)
window.DSA_THEORY_DEEP = window.DSA_THEORY_DEEP || {};

// ---------- SVG MINH HỌA TRỰC QUAN ----------
const SVG_GROWTH_CURVES = `
<div class="svg-box">
<svg viewBox="0 0 660 215" width="660" height="215" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Left: Big-O Growth Curves -->
  <text x="185" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">So sánh tốc độ tăng số phép toán theo n</text>
  <!-- Axes -->
  <g stroke="#94a3b8" stroke-width="1.5">
    <line x1="42" y1="180" x2="345" y2="180"/>
    <line x1="42" y1="180" x2="42" y2="32"/>
  </g>
  <polygon points="348,180 340,176 340,184" fill="#94a3b8"/>
  <polygon points="42,29 38,37 46,37" fill="#94a3b8"/>
  <text x="342" y="196" font-size="10.5" fill="#475569" font-weight="700" text-anchor="end">Kích thước n →</text>
  <text x="14" y="110" font-size="10" fill="#475569" font-weight="700" transform="rotate(-90 14 110)" text-anchor="middle">Số bước T(n)</text>

  <!-- Curves -->
  <path d="M 44 172 L 295 172" fill="none" stroke="#15803d" stroke-width="2.2"/>
  <path d="M 44 170 Q 110 156 295 152" fill="none" stroke="#0f766e" stroke-width="2.2"/>
  <path d="M 44 176 L 285 112" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 44 176 Q 170 132 255 72" fill="none" stroke="#4338ca" stroke-width="2.2"/>
  <path d="M 44 176 Q 125 148 188 42" fill="none" stroke="#b45309" stroke-width="2.3"/>
  <path d="M 44 176 Q 92 162 122 38" fill="none" stroke="#b91c1c" stroke-width="2.5"/>

  <!-- Labels -->
  <g font-size="10.5" font-weight="700" font-family="'Roboto Mono', Consolas, monospace">
    <text x="300" y="175" fill="#15803d">O(1)</text>
    <text x="300" y="155" fill="#0f766e">O(log n)</text>
    <text x="290" y="115" fill="#2563eb">O(n)</text>
    <text x="260" y="74" fill="#4338ca">O(n log n)</text>
    <text x="193" y="47" fill="#b45309">O(n<tspan baseline-shift="super" font-size="8">2</tspan>)</text>
    <text x="127" y="44" fill="#b91c1c">O(2<tspan baseline-shift="super" font-size="8">n</tspan>)</text>
  </g>

  <line x1="370" y1="16" x2="370" y2="202" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Geometric Sum Trap 1+2+4+8 = 2n-1 -->
  <text x="515" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Tại sao 1 + 2 + 4 + ... + n = O(n)?</text>
  <text x="515" y="36" font-size="10.5" fill="#475569" text-anchor="middle">Bẫy vòng i*=2, j=1..i (VD n = 8)</text>

  <g font-family="'Roboto Mono', Consolas, monospace" font-size="10.5" font-weight="700">
    <rect x="405" y="52" width="22" height="22" rx="4" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
    <text x="416" y="67" fill="#4338ca" text-anchor="middle">1</text>
    <text x="436" y="67" fill="#64748b" font-weight="500">i = 1 → 1 bước</text>

    <rect x="405" y="80" width="44" height="22" rx="4" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.4"/>
    <text x="427" y="95" fill="#4338ca" text-anchor="middle">2</text>
    <text x="458" y="95" fill="#64748b" font-weight="500">i = 2 → 2 bước</text>

    <rect x="405" y="108" width="88" height="22" rx="4" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.4"/>
    <text x="449" y="123" fill="#0f766e" text-anchor="middle">4</text>
    <text x="502" y="123" fill="#64748b" font-weight="500">i = 4 → 4 bước</text>

    <rect x="405" y="136" width="176" height="24" rx="4" fill="#0f766e" stroke="#0f766e" stroke-width="1.4"/>
    <text x="493" y="152" fill="#ffffff" text-anchor="middle">n = 8 (chiếm hơn nửa tổng!)</text>
  </g>
  <rect x="392" y="170" width="248" height="32" rx="7" fill="#f0fdfa" stroke="#99f6e4"/>
  <text x="516" y="184" font-size="10.5" font-weight="700" fill="#0f766e" text-anchor="middle">Tổng = 1 + 2 + 4 + 8 = 15 = 2n - 1</text>
  <text x="516" y="197" font-size="10" fill="#475569" text-anchor="middle">Mọi tầng trước cộng lại &lt; tầng cuối → O(n)!</text>
</svg>
</div>`;

const SVG_DOUBLE_POINTER = `
<div class="svg-box">
<svg viewBox="0 0 660 205" width="660" height="205" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Left: Pass by value Node *head (FAIL) -->
  <text x="160" y="18" font-size="12" font-weight="800" fill="#b91c1c" text-anchor="middle">Truyền Node *head (SAI — chỉ sửa bản sao)</text>

  <rect x="20" y="34" width="115" height="54" rx="7" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
  <text x="77" y="51" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">main(): head</text>
  <rect x="36" y="58" width="83" height="22" rx="4" fill="#eef2ff" stroke="#4338ca"/>
  <text x="77" y="73" font-size="10.5" font-weight="700" font-family="'Roboto Mono', Consolas, monospace" fill="#4338ca" text-anchor="middle">0x100</text>

  <rect x="20" y="114" width="115" height="58" rx="7" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="77" y="131" font-size="10.5" font-weight="700" fill="#b91c1c" text-anchor="middle">hàm: h (bản sao)</text>
  <rect x="36" y="138" width="83" height="24" rx="4" fill="#fee2e2" stroke="#b91c1c"/>
  <text x="77" y="154" font-size="10" font-weight="700" font-family="'Roboto Mono', Consolas, monospace" fill="#b91c1c" text-anchor="middle">0x100→0x500</text>

  <!-- Nodes -->
  <rect x="195" y="42" width="102" height="36" rx="6" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
  <text x="246" y="57" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">Node cũ (20)</text>
  <text x="246" y="71" font-size="9.5" font-family="'Roboto Mono', Consolas, monospace" fill="#64748b" text-anchor="middle">đ/c 0x100</text>

  <rect x="195" y="124" width="102" height="36" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
  <text x="246" y="139" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">Node mới (10)</text>
  <text x="246" y="153" font-size="9.5" font-family="'Roboto Mono', Consolas, monospace" fill="#b45309" text-anchor="middle">đ/c 0x500</text>

  <line x1="135" y1="61" x2="190" y2="61" stroke="#4338ca" stroke-width="1.8"/>
  <polygon points="194,61 186,57 186,65" fill="#4338ca"/>
  <line x1="135" y1="143" x2="190" y2="143" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="4 2"/>
  <polygon points="194,143 186,139 186,147" fill="#b91c1c"/>
  <text x="160" y="192" font-size="10.5" fill="#b91c1c" font-weight="700" text-anchor="middle">Thoát hàm: main.head vẫn trỏ 0x100!</text>

  <line x1="328" y1="14" x2="328" y2="196" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Pass Node **head (OK) -->
  <text x="495" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Truyền Node **head (&amp;head) — CHUẨN C</text>

  <rect x="346" y="34" width="128" height="60" rx="7" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.6"/>
  <text x="410" y="50" font-size="10.5" font-weight="700" fill="#0f766e" text-anchor="middle">main(): head (ở 0xFF0)</text>
  <rect x="362" y="58" width="96" height="24" rx="4" fill="#ccfbf1" stroke="#0f766e"/>
  <text x="410" y="74" font-size="10.5" font-weight="700" font-family="'Roboto Mono', Consolas, monospace" fill="#0f766e" text-anchor="middle">*head = 0x500</text>

  <rect x="346" y="122" width="128" height="48" rx="7" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
  <text x="410" y="139" font-size="10.5" font-weight="700" fill="#4338ca" text-anchor="middle">hàm: Node **head</text>
  <text x="410" y="157" font-size="10.5" font-weight="700" font-family="'Roboto Mono', Consolas, monospace" fill="#0f172a" text-anchor="middle">giữ địa chỉ 0xFF0</text>

  <!-- Arrow from **head up to main.head -->
  <line x1="410" y1="122" x2="410" y2="99" stroke="#0f766e" stroke-width="2"/>
  <polygon points="410,94 406,102 414,102" fill="#0f766e"/>

  <!-- New Node -> Old Node -->
  <rect x="526" y="42" width="114" height="38" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.6"/>
  <text x="583" y="58" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">Node mới (10)</text>
  <text x="583" y="72" font-size="9.5" font-family="'Roboto Mono', Consolas, monospace" fill="#0f766e" text-anchor="middle">đ/c 0x500</text>

  <rect x="526" y="122" width="114" height="36" rx="6" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>
  <text x="583" y="137" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">Node cũ (20)</text>
  <text x="583" y="151" font-size="9.5" font-family="'Roboto Mono', Consolas, monospace" fill="#64748b" text-anchor="middle">đ/c 0x100</text>

  <line x1="474" y1="62" x2="521" y2="62" stroke="#0f766e" stroke-width="2"/>
  <polygon points="525,62 517,58 517,66" fill="#0f766e"/>
  <line x1="583" y1="80" x2="583" y2="117" stroke="#4338ca" stroke-width="1.8"/>
  <polygon points="583,121 579,113 587,113" fill="#4338ca"/>
  <text x="606" y="103" font-size="9.5" font-family="'Roboto Mono', Consolas, monospace" fill="#4338ca">next</text>

  <text x="495" y="192" font-size="10.5" fill="#0f766e" font-weight="700" text-anchor="middle">Sửa trực tiếp *head → main.head đổi sang 0x500!</text>
</svg>
</div>`;

const SVG_INFIX_POSTFIX = `
<div class="svg-box">
<svg viewBox="0 0 660 218" width="660" height="218" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <text x="330" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Minh họa Stack chuyển Trung tố → Hậu tố: 2 + 3 * 4 - 5</text>

  <!-- 5 step columns -->
  <g font-size="10.5" text-anchor="middle">
    <!-- Col 1 -->
    <rect x="12" y="30" width="118" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="71" y="47" font-weight="800" fill="#334155">1. Đọc 2, +</text>
    <text x="71" y="64" font-size="9.5" fill="#64748b">Số ra Output</text>
    <text x="71" y="77" font-size="9.5" fill="#64748b">+ chờ trong Stack</text>
    <rect x="44" y="92" width="54" height="52" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <rect x="50" y="118" width="42" height="20" rx="4" fill="#eef2ff" stroke="#4338ca"/>
    <text x="71" y="132" font-family="'Roboto Mono', Consolas, monospace" font-weight="800" fill="#4338ca">+</text>
    <text x="71" y="160" font-size="9.5" fill="#64748b">Output:</text>
    <text x="71" y="175" font-family="'Roboto Mono', Consolas, monospace" font-weight="700" fill="#0f766e">2</text>

    <!-- Col 2 -->
    <rect x="142" y="30" width="118" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="201" y="47" font-weight="800" fill="#334155">2. Đọc 3, *</text>
    <text x="201" y="64" font-size="9.5" fill="#b45309">* ưu tiên &gt; +</text>
    <text x="201" y="77" font-size="9.5" fill="#b45309">Đẩy * lên trên +!</text>
    <rect x="174" y="92" width="54" height="52" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <rect x="180" y="96" width="42" height="20" rx="4" fill="#fef3c7" stroke="#b45309"/>
    <text x="201" y="110" font-family="'Roboto Mono', Consolas, monospace" font-weight="800" fill="#b45309">*</text>
    <rect x="180" y="118" width="42" height="20" rx="4" fill="#eef2ff" stroke="#4338ca"/>
    <text x="201" y="132" font-family="'Roboto Mono', Consolas, monospace" font-weight="800" fill="#4338ca">+</text>
    <text x="201" y="160" font-size="9.5" fill="#64748b">Output:</text>
    <text x="201" y="175" font-family="'Roboto Mono', Consolas, monospace" font-weight="700" fill="#0f766e">2 3</text>

    <!-- Col 3 -->
    <rect x="272" y="30" width="118" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="331" y="47" font-weight="800" fill="#334155">3. Đọc 4</text>
    <text x="331" y="64" font-size="9.5" fill="#64748b">Số 4 ra thẳng</text>
    <text x="331" y="77" font-size="9.5" fill="#64748b">Output</text>
    <rect x="304" y="92" width="54" height="52" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <rect x="310" y="96" width="42" height="20" rx="4" fill="#fef3c7" stroke="#b45309"/>
    <text x="331" y="110" font-family="'Roboto Mono', Consolas, monospace" font-weight="800" fill="#b45309">*</text>
    <rect x="310" y="118" width="42" height="20" rx="4" fill="#eef2ff" stroke="#4338ca"/>
    <text x="331" y="132" font-family="'Roboto Mono', Consolas, monospace" font-weight="800" fill="#4338ca">+</text>
    <text x="331" y="160" font-size="9.5" fill="#64748b">Output:</text>
    <text x="331" y="175" font-family="'Roboto Mono', Consolas, monospace" font-weight="700" fill="#0f766e">2 3 4</text>

    <!-- Col 4 -->
    <rect x="402" y="30" width="122" height="156" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
    <text x="463" y="47" font-weight="800" fill="#b45309">4. Gặp dấu -</text>
    <text x="463" y="64" font-size="9.5" fill="#b45309">* và + đều ≥ -</text>
    <text x="463" y="77" font-size="9.5" fill="#b45309">Pop *, + rồi Push -</text>
    <rect x="436" y="92" width="54" height="52" rx="4" fill="#ffffff" stroke="#b45309" stroke-dasharray="3 2"/>
    <rect x="442" y="118" width="42" height="20" rx="4" fill="#fee2e2" stroke="#b91c1c"/>
    <text x="463" y="132" font-family="'Roboto Mono', Consolas, monospace" font-weight="800" fill="#b91c1c">-</text>
    <text x="463" y="160" font-size="9.5" fill="#64748b">Output:</text>
    <text x="463" y="175" font-family="'Roboto Mono', Consolas, monospace" font-weight="700" fill="#0f766e">2 3 4 * +</text>

    <!-- Col 5 -->
    <rect x="536" y="30" width="114" height="156" rx="8" fill="#f0fdfa" stroke="#5eead4"/>
    <text x="593" y="47" font-weight="800" fill="#0f766e">5. Đọc 5 &amp; hết</text>
    <text x="593" y="64" font-size="9.5" fill="#0f766e">In 5, xả hết</text>
    <text x="593" y="77" font-size="9.5" fill="#0f766e">Stack còn lại (-)</text>
    <rect x="566" y="92" width="54" height="52" rx="4" fill="#ffffff" stroke="#0f766e" stroke-dasharray="3 2"/>
    <text x="593" y="122" font-size="9.5" fill="#94a3b8">(rỗng)</text>
    <text x="593" y="160" font-size="9.5" fill="#0f766e" font-weight="700">Kết quả:</text>
    <text x="593" y="175" font-family="'Roboto Mono', Consolas, monospace" font-weight="800" fill="#0f766e">2 3 4 * + 5 -</text>
  </g>
  <text x="330" y="206" font-size="10.5" fill="#475569" text-anchor="middle">Quy tắc vàng: Stack giữ toán tử ưu tiên TĂNG DẦN từ đáy lên đỉnh — hễ gặp toán tử mới ≤ đỉnh là rút đỉnh ra ngay!</text>
</svg>
</div>`;

const SVG_RECURSION_TREE = `
<div class="svg-box">
<svg viewBox="0 0 660 232" width="660" height="232" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <text x="215" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Cây gọi hàm count(4) — Tổng = 1 + 2 + 4 + 8 = 15 lời gọi</text>

  <!-- Tree edges -->
  <g stroke="#cbd5e1" stroke-width="1.6">
    <!-- L1->L2 -->
    <line x1="215" y1="44" x2="115" y2="88"/><line x1="215" y1="44" x2="315" y2="88"/>
    <!-- L2->L3 -->
    <line x1="115" y1="88" x2="65" y2="132"/><line x1="115" y1="88" x2="165" y2="132"/>
    <line x1="315" y1="88" x2="265" y2="132"/><line x1="315" y1="88" x2="365" y2="132"/>
    <!-- L3->L4 -->
    <line x1="65" y1="132" x2="38" y2="178"/><line x1="65" y1="132" x2="92" y2="178"/>
    <line x1="165" y1="132" x2="140" y2="178"/><line x1="165" y1="132" x2="190" y2="178"/>
    <line x1="265" y1="132" x2="240" y2="178"/><line x1="265" y1="132" x2="290" y2="178"/>
    <line x1="365" y1="132" x2="340" y2="178"/><line x1="365" y1="132" x2="390" y2="178"/>
  </g>
  <!-- Highlighted active Call Stack branch (leftmost) -->
  <g stroke="#0f766e" stroke-width="2.6">
    <line x1="215" y1="44" x2="115" y2="88"/>
    <line x1="115" y1="88" x2="65" y2="132"/>
    <line x1="65" y1="132" x2="38" y2="178"/>
  </g>

  <!-- Nodes -->
  <g stroke="#4338ca" stroke-width="1.4" fill="#eef2ff">
    <circle cx="315" cy="88" r="14"/>
    <circle cx="165" cy="132" r="13"/><circle cx="265" cy="132" r="13"/><circle cx="365" cy="132" r="13"/>
    <circle cx="92" cy="178" r="12"/><circle cx="140" cy="178" r="12"/><circle cx="190" cy="178" r="12"/>
    <circle cx="240" cy="178" r="12"/><circle cx="290" cy="178" r="12"/><circle cx="340" cy="178" r="12"/><circle cx="390" cy="178" r="12"/>
  </g>
  <!-- Active branch nodes -->
  <g stroke="#0f766e" stroke-width="2" fill="#ccfbf1">
    <circle cx="215" cy="44" r="15"/><circle cx="115" cy="88" r="14"/>
    <circle cx="65" cy="132" r="13"/><circle cx="38" cy="178" r="12"/>
  </g>

  <!-- Labels -->
  <g font-size="9.5" font-weight="700" font-family="'Roboto Mono', Consolas, monospace" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="215" y="44">c(4)</text>
    <text x="115" y="88">c(3)</text><text x="315" y="88">c(3)</text>
    <text x="65" y="132">c(2)</text><text x="165" y="132">c(2)</text><text x="265" y="132">c(2)</text><text x="365" y="132">c(2)</text>
    <text x="38" y="178">1</text><text x="92" y="178">1</text><text x="140" y="178">1</text><text x="190" y="178">1</text>
    <text x="240" y="178">1</text><text x="290" y="178">1</text><text x="340" y="178">1</text><text x="390" y="178">1</text>
  </g>

  <text x="215" y="214" font-size="10.5" fill="#475569" text-anchor="middle">Giá trị trả về = 8 lá (2<tspan baseline-shift="super" font-size="8">3</tspan>) • Tổng lời gọi = 15 nút (2<tspan baseline-shift="super" font-size="8">4</tspan> - 1)</text>

  <line x1="430" y1="16" x2="430" y2="218" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Call Stack Memory O(n) -->
  <text x="545" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Call Stack chỉ tốn O(n)!</text>
  <rect x="462" y="36" width="166" height="148" rx="9" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.6"/>
  <g font-family="'Roboto Mono', Consolas, monospace" font-size="11" font-weight="700" text-anchor="middle">
    <rect x="478" y="48" width="134" height="26" rx="5" fill="#0f766e"/>
    <text x="545" y="65" fill="#ffffff">c(1) ← Đang chạy</text>
    <rect x="478" y="80" width="134" height="26" rx="5" fill="#ccfbf1" stroke="#0f766e"/>
    <text x="545" y="97" fill="#0f172a">c(2) (chờ kết quả)</text>
    <rect x="478" y="112" width="134" height="26" rx="5" fill="#ccfbf1" stroke="#0f766e"/>
    <text x="545" y="129" fill="#0f172a">c(3) (chờ kết quả)</text>
    <rect x="478" y="144" width="134" height="26" rx="5" fill="#eef2ff" stroke="#4338ca"/>
    <text x="545" y="161" fill="#4338ca">c(4) (đáy Stack)</text>
  </g>
  <text x="545" y="201" font-size="10.5" fill="#0f766e" font-weight="700" text-anchor="middle">Xong nhánh trái → giải phóng ngay</text>
  <text x="545" y="216" font-size="10" fill="#475569" text-anchor="middle">Tối đa chỉ chứa n = 4 khung hàm!</text>
</svg>
</div>`;

const SVG_BST_DELETE_2 = `
<div class="svg-box">
<svg viewBox="0 0 660 218" width="660" height="218" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Panel 1: Find In-order Successor -->
  <text x="108" y="18" font-size="11.5" font-weight="800" fill="#b91c1c" text-anchor="middle">1. Xóa nút 50 (có 2 con)</text>
  <g stroke="#94a3b8" stroke-width="1.7">
    <line x1="96" y1="48" x2="50" y2="92"/><line x1="96" y1="48" x2="146" y2="92"/>
    <line x1="146" y1="92" x2="112" y2="136"/><line x1="146" y1="92" x2="180" y2="136"/>
    <line x1="112" y1="136" x2="140" y2="176"/>
  </g>
  <circle cx="96" cy="48" r="14" fill="#fee2e2" stroke="#b91c1c" stroke-width="2" stroke-dasharray="3 2"/>
  <circle cx="50" cy="92" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
  <circle cx="146" cy="92" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
  <circle cx="112" cy="136" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
  <circle cx="180" cy="136" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
  <circle cx="140" cy="176" r="13" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.5"/>
  <g font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="96" y="48" fill="#b91c1c">50</text><text x="50" y="92">30</text><text x="146" y="92">70</text>
    <text x="112" y="136" fill="#b45309">60</text><text x="180" y="136">80</text><text x="140" y="176">65</text>
  </g>
  <text x="108" y="206" font-size="10" fill="#b45309" font-weight="700" text-anchor="middle">Tìm trái nhất bên phải → nút 60</text>

  <!-- Arrow 1->2 -->
  <line x1="205" y1="108" x2="225" y2="108" stroke="#0f766e" stroke-width="2"/>
  <polygon points="230,108 222,104 222,112" fill="#0f766e"/>

  <!-- Panel 2: Copy 60 -> 50 -->
  <text x="330" y="18" font-size="11.5" font-weight="800" fill="#b45309" text-anchor="middle">2. Chép 60 lên thay 50</text>
  <g stroke="#94a3b8" stroke-width="1.7">
    <line x1="318" y1="48" x2="272" y2="92"/><line x1="318" y1="48" x2="368" y2="92"/>
    <line x1="368" y1="92" x2="334" y2="136"/><line x1="368" y1="92" x2="402" y2="136"/>
    <line x1="334" y1="136" x2="362" y2="176"/>
  </g>
  <circle cx="318" cy="48" r="14" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
  <circle cx="272" cy="92" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
  <circle cx="368" cy="92" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
  <circle cx="334" cy="136" r="14" fill="#fee2e2" stroke="#b91c1c" stroke-width="2" stroke-dasharray="3 2"/>
  <circle cx="402" cy="136" r="13" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5"/>
  <circle cx="362" cy="176" r="13" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.5"/>
  <g font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="318" y="48" fill="#0f766e">60</text><text x="272" y="92">30</text><text x="368" y="92">70</text>
    <text x="334" y="136" fill="#b91c1c">60</text><text x="402" y="136">80</text><text x="362" y="176">65</text>
  </g>
  <text x="330" y="206" font-size="10" fill="#475569" font-weight="600" text-anchor="middle">Nút 60 cũ chỉ còn tối đa 1 con (65)</text>

  <!-- Arrow 2->3 -->
  <line x1="427" y1="108" x2="447" y2="108" stroke="#0f766e" stroke-width="2"/>
  <polygon points="452,108 444,104 444,112" fill="#0f766e"/>

  <!-- Panel 3: Delete old 60 (1-child case) -->
  <text x="556" y="18" font-size="11.5" font-weight="800" fill="#0f766e" text-anchor="middle">3. Xóa 60 cũ → nối 70 sang 65</text>
  <g stroke="#0f766e" stroke-width="1.8">
    <line x1="550" y1="54" x2="502" y2="102"/><line x1="550" y1="54" x2="598" y2="102"/>
    <line x1="598" y1="102" x2="564" y2="152"/><line x1="598" y1="102" x2="632" y2="152"/>
  </g>
  <g stroke="#0f766e" stroke-width="1.6" fill="#ccfbf1">
    <circle cx="550" cy="54" r="14"/><circle cx="502" cy="102" r="13"/><circle cx="598" cy="102" r="13"/>
    <circle cx="564" cy="152" r="13"/><circle cx="632" cy="152" r="13"/>
  </g>
  <g font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="550" y="54">60</text><text x="502" y="102">30</text><text x="598" y="102">70</text>
    <text x="564" y="152">65</text><text x="632" y="152">80</text>
  </g>
  <text x="556" y="206" font-size="10" fill="#0f766e" font-weight="700" text-anchor="middle">Giữ nguyên luật BST: 30 &lt; 60 &lt; 65 &lt; 70 &lt; 80!</text>
</svg>
</div>`;

const SVG_DSW_ALGORITHM = `
<div class="svg-box">
<svg viewBox="0 0 680 272" width="680" height="272" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Panel 1: Skewed BST -->
  <rect x="8" y="8" width="194" height="206" rx="10" fill="#fef2f2" fill-opacity="0.45" stroke="#fecaca"/>
  <text x="105" y="26" font-size="11.5" font-weight="800" fill="#b91c1c" text-anchor="middle">0. BST mất cân bằng (n = 7)</text>
  <g stroke="#b91c1c" stroke-width="1.6">
    <line x1="126" y1="54" x2="80" y2="96"/><line x1="126" y1="54" x2="160" y2="96"/>
    <line x1="80" y1="96" x2="50" y2="138"/><line x1="80" y1="96" x2="110" y2="138"/>
    <line x1="50" y1="138" x2="28" y2="180"/>
    <line x1="160" y1="96" x2="182" y2="138"/>
  </g>
  <g stroke="#b91c1c" stroke-width="1.5" fill="#fee2e2">
    <circle cx="126" cy="54" r="12.5"/><circle cx="80" cy="96" r="12.5"/><circle cx="160" cy="96" r="12.5"/>
    <circle cx="50" cy="138" r="12.5"/><circle cx="110" cy="138" r="12.5"/><circle cx="182" cy="138" r="12.5"/>
    <circle cx="28" cy="180" r="12.5"/>
  </g>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="126" y="54">25</text><text x="80" y="96">15</text><text x="160" y="96">30</text>
    <text x="50" y="138">10</text><text x="110" y="138">20</text><text x="182" y="138">35</text>
    <text x="28" y="180">5</text>
  </g>
  <text x="105" y="204" font-size="10" fill="#64748b" text-anchor="middle">Lệch trái (h = 4)</text>

  <!-- Arrow Phase 1 -->
  <line x1="206" y1="112" x2="232" y2="112" stroke="#4338ca" stroke-width="2.2"/>
  <polygon points="237,112 229,107 229,117" fill="#4338ca"/>
  <text x="220" y="96" font-size="9.5" font-weight="800" fill="#4338ca" text-anchor="middle">Pha 1</text>
  <text x="220" y="128" font-size="9" font-weight="700" fill="#4338ca" text-anchor="middle">Xoay</text>
  <text x="220" y="139" font-size="9" font-weight="700" fill="#4338ca" text-anchor="middle">PHẢI</text>

  <!-- Panel 2: Backbone / Vine -->
  <rect x="240" y="8" width="194" height="206" rx="10" fill="#eef2ff" fill-opacity="0.55" stroke="#c7d2fe"/>
  <text x="337" y="26" font-size="11.5" font-weight="800" fill="#4338ca" text-anchor="middle">1. "Xương sống" (Backbone)</text>
  <g stroke="#4338ca" stroke-width="1.8">
    <line x1="264" y1="48" x2="288" y2="71"/>
    <line x1="288" y1="71" x2="312" y2="94"/>
    <line x1="312" y1="94" x2="336" y2="117"/>
    <line x1="336" y1="117" x2="360" y2="140"/>
    <line x1="360" y1="140" x2="384" y2="163"/>
    <line x1="384" y1="163" x2="408" y2="186"/>
  </g>
  <g stroke="#4338ca" stroke-width="1.5" fill="#ffffff">
    <circle cx="264" cy="48" r="11.5"/><circle cx="288" cy="71" r="11.5"/>
    <circle cx="312" cy="94" r="11.5"/><circle cx="336" cy="117" r="11.5"/>
    <circle cx="360" cy="140" r="11.5"/><circle cx="384" cy="163" r="11.5"/>
    <circle cx="408" cy="186" r="11.5"/>
  </g>
  <g font-size="10" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="264" y="48">5</text><text x="288" y="71">10</text><text x="312" y="94">15</text>
    <text x="336" y="117">20</text><text x="360" y="140">25</text><text x="384" y="163">30</text>
    <text x="408" y="186">35</text>
  </g>
  <text x="305" y="186" font-size="9.5" fill="#4338ca" font-weight="700" text-anchor="middle">0 con trái!</text>
  <text x="337" y="204" font-size="10" fill="#475569" text-anchor="middle">Toàn bộ dồn thành chuỗi phải</text>

  <!-- Arrow Phase 2 -->
  <line x1="438" y1="112" x2="464" y2="112" stroke="#0f766e" stroke-width="2.2"/>
  <polygon points="469,112 461,107 461,117" fill="#0f766e"/>
  <text x="452" y="96" font-size="9.5" font-weight="800" fill="#0f766e" text-anchor="middle">Pha 2</text>
  <text x="452" y="128" font-size="9" font-weight="700" fill="#0f766e" text-anchor="middle">Xoay</text>
  <text x="452" y="139" font-size="9" font-weight="700" fill="#0f766e" text-anchor="middle">TRÁI</text>

  <!-- Panel 3: Perfectly Balanced BST -->
  <rect x="472" y="8" width="200" height="206" rx="10" fill="#f0fdfa" fill-opacity="0.7" stroke="#99f6e4"/>
  <text x="572" y="26" font-size="11.5" font-weight="800" fill="#0f766e" text-anchor="middle">2. Cây cân bằng hoàn hảo</text>
  <g stroke="#0f766e" stroke-width="1.8">
    <line x1="572" y1="64" x2="522" y2="114"/><line x1="572" y1="64" x2="622" y2="114"/>
    <line x1="522" y1="114" x2="495" y2="164"/><line x1="522" y1="114" x2="549" y2="164"/>
    <line x1="622" y1="114" x2="595" y2="164"/><line x1="622" y1="114" x2="649" y2="164"/>
  </g>
  <g stroke="#0f766e" stroke-width="1.6" fill="#ccfbf1">
    <circle cx="572" cy="64" r="13"/><circle cx="522" cy="114" r="13"/><circle cx="622" cy="114" r="13"/>
    <circle cx="495" cy="164" r="12.5"/><circle cx="549" cy="164" r="12.5"/>
    <circle cx="595" cy="164" r="12.5"/><circle cx="649" cy="164" r="12.5"/>
  </g>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="572" y="64">20</text><text x="522" y="114">10</text><text x="622" y="114">30</text>
    <text x="495" y="164">5</text><text x="549" y="164">15</text>
    <text x="595" y="164">25</text><text x="649" y="164">35</text>
  </g>
  <text x="572" y="204" font-size="10" fill="#0f766e" font-weight="700" text-anchor="middle">Chiều cao h = 3 • LNR không đổi!</text>

  <!-- Bottom detail ribbon -->
  <rect x="8" y="224" width="664" height="40" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="241" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">Cách nén ở Pha 2 (n = 7): Đợt 1 xoay trái 3 cặp (5←10, 15←20, 25←30) → Đợt 2 xoay trái gốc (10←20) → Xong!</text>
  <text x="340" y="256" font-size="10" fill="#475569" text-anchor="middle">Chỉ dùng thao tác xoay con trỏ tại chỗ (không cấp phát mảng phụ) → Thời gian O(n), Bộ nhớ phụ O(1)!</text>
</svg>
</div>`;

const SVG_RAM_VS_LL = `
<div class="svg-box">
<svg viewBox="0 0 640 165" width="640" height="165" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Array -->
  <text x="12" y="22" font-size="12.5" font-weight="800" fill="#4338ca">1. Mảng (Lưu trữ tuần tự — Liền kề nhau trong RAM)</text>
  <g stroke="#4338ca" stroke-width="1.6" fill="#eef2ff">
    <rect x="12" y="34" width="70" height="36" rx="4"/><rect x="82" y="34" width="70" height="36" rx="4"/>
    <rect x="152" y="34" width="70" height="36" rx="4"/><rect x="222" y="34" width="70" height="36" rx="4"/>
  </g>
  <g font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">
    <text x="47" y="56">a[0] = 10</text><text x="117" y="56">a[1] = 20</text>
    <text x="187" y="56">a[2] = 30</text><text x="257" y="56">a[3] = 40</text>
  </g>
  <g font-size="10.5" fill="#64748b" text-anchor="middle" font-family="'Roboto Mono', Consolas, monospace">
    <text x="47" y="84">0x1000</text><text x="117" y="84">0x1004</text>
    <text x="187" y="84">0x1008</text><text x="257" y="84">0x100C</text>
  </g>
  <text x="310" y="50" font-size="11.5" fill="#0f766e" font-weight="600">→ Biết địa chỉ đầu là cộng 1 phép tính</text>
  <text x="310" y="67" font-size="11.5" fill="#0f766e" font-weight="600">nhảy thẳng tới a[i] trong O(1)!</text>

  <!-- Linked List -->
  <text x="12" y="112" font-size="12.5" font-weight="800" fill="#0f766e">2. Danh sách liên kết (Lưu trữ móc nối — Rải rác, nối bằng con trỏ)</text>
  <defs>
    <marker id="llArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <text x="12" y="143" font-size="11.5" font-weight="700" fill="#b45309">head</text>
  <line x1="48" y1="139" x2="74" y2="139" stroke="#0f766e" stroke-width="1.8" marker-end="url(#llArr)"/>
  <g stroke="#0f766e" stroke-width="1.5" fill="#f0fdfa">
    <rect x="78" y="122" width="54" height="32" rx="4"/><rect x="132" y="122" width="32" height="32" rx="4" fill="#ccfbf1"/>
    <rect x="210" y="122" width="54" height="32" rx="4"/><rect x="264" y="122" width="32" height="32" rx="4" fill="#ccfbf1"/>
    <rect x="342" y="122" width="54" height="32" rx="4"/><rect x="396" y="122" width="32" height="32" rx="4" fill="#ccfbf1"/>
  </g>
  <g font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">
    <text x="105" y="142">10</text><text x="148" y="142">•</text>
    <text x="237" y="142">20</text><text x="280" y="142">•</text>
    <text x="369" y="142">30</text><text x="412" y="142">∅</text>
  </g>
  <line x1="154" y1="138" x2="206" y2="138" stroke="#0f766e" stroke-width="1.8" marker-end="url(#llArr)"/>
  <line x1="286" y1="138" x2="338" y2="138" stroke="#0f766e" stroke-width="1.8" marker-end="url(#llArr)"/>
  <text x="444" y="136" font-size="11.5" fill="#475569">Muốn chèn/xóa chỉ cần đổi mũi tên</text>
  <text x="444" y="152" font-size="11.5" fill="#475569">O(1), nhưng tìm phần tử thứ i phải đi bộ!</text>
</svg>
</div>`;

const SVG_CIRCULAR_QUEUE = `
<div class="svg-box">
<svg viewBox="0 0 620 155" width="620" height="155" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <text x="12" y="20" font-size="12" font-weight="800" fill="#b91c1c">Vấn đề TRÀN GIẢ ở Queue mảng thẳng (MAX = 5):</text>
  <g stroke="#cbd5e1" stroke-width="1.5">
    <rect x="12" y="30" width="54" height="32" fill="#f8fafc"/><rect x="66" y="30" width="54" height="32" fill="#f8fafc"/>
    <rect x="120" y="30" width="54" height="32" fill="#f8fafc"/><rect x="174" y="30" width="54" height="32" fill="#fee2e2"/>
    <rect x="228" y="30" width="54" height="32" fill="#fee2e2"/>
  </g>
  <g font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">
    <text x="39" y="50" fill="#94a3b8">(trống)</text><text x="93" y="50" fill="#94a3b8">(trống)</text>
    <text x="147" y="50" fill="#94a3b8">(trống)</text><text x="201" y="50">44</text><text x="255" y="50">55</text>
  </g>
  <g font-size="10.5" font-family="'Roboto Mono', Consolas, monospace" text-anchor="middle" fill="#64748b">
    <text x="39" y="76">[0]</text><text x="93" y="76">[1]</text><text x="147" y="76">[2]</text>
    <text x="201" y="76" fill="#0f766e" font-weight="700">[3] front</text>
    <text x="255" y="76" fill="#b91c1c" font-weight="700">[4] rear</text>
  </g>
  <text x="298" y="46" font-size="11.5" fill="#475569">Đầu mảng trống 3 ô nhưng</text>
  <text x="298" y="63" font-size="11.5" fill="#b91c1c" font-weight="700">rear == 4 (đụng tường) → không thêm được!</text>

  <text x="12" y="106" font-size="12" font-weight="800" fill="#0f766e">Giải pháp HÀNG ĐỢI VÒNG: rear = (rear + 1) % 5 → (4 + 1) % 5 = 0!</text>
  <g stroke="#0f766e" stroke-width="1.5">
    <rect x="12" y="116" width="54" height="30" fill="#ccfbf1"/><rect x="66" y="116" width="54" height="30" fill="#f8fafc"/>
    <rect x="120" y="116" width="54" height="30" fill="#f8fafc"/><rect x="174" y="116" width="54" height="30" fill="#e0e7ff"/>
    <rect x="228" y="116" width="54" height="30" fill="#e0e7ff"/>
  </g>
  <g font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">
    <text x="39" y="135" fill="#0f766e">66 (mới)</text><text x="201" y="135">44</text><text x="255" y="135">55</text>
  </g>
  <text x="298" y="135" font-size="11.5" fill="#0f766e" font-weight="600">66 quay vòng về ô [0] → tận dụng 100% mảng!</text>
</svg>
</div>`;

const SVG_FULL_VS_COMPLETE = `
<div class="svg-box">
<svg viewBox="0 0 600 185" width="600" height="185" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- Full/Perfect -->
  <text x="135" y="18" font-size="12.5" font-weight="800" fill="#4338ca" text-anchor="middle">Cây nhị phân ĐẦY ĐỦ (cao h=3, 7 nút)</text>
  <g stroke="#4338ca" stroke-width="1.8">
    <line x1="135" y1="45" x2="75" y2="95"/><line x1="135" y1="45" x2="195" y2="95"/>
    <line x1="75" y1="95" x2="45" y2="148"/><line x1="75" y1="95" x2="105" y2="148"/>
    <line x1="195" y1="95" x2="165" y2="148"/><line x1="195" y1="95" x2="225" y2="148"/>
  </g>
  <g stroke="#4338ca" stroke-width="1.8" fill="#eef2ff">
    <circle cx="135" cy="45" r="14"/><circle cx="75" cy="95" r="14"/><circle cx="195" cy="95" r="14"/>
    <circle cx="45" cy="148" r="14"/><circle cx="105" cy="148" r="14"/><circle cx="165" cy="148" r="14"/><circle cx="225" cy="148" r="14"/>
  </g>
  <g font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">
    <text x="135" y="45">1</text><text x="75" y="95">2</text><text x="195" y="95">3</text>
    <text x="45" y="148">4</text><text x="105" y="148">5</text><text x="165" y="148">6</text><text x="225" y="148">7</text>
  </g>
  <text x="135" y="176" font-size="11" fill="#475569" text-anchor="middle">Kín toàn bộ các mức: đúng 2<tspan baseline-shift="super" font-size="8">h</tspan> - 1 nút</text>

  <!-- Complete -->
  <text x="450" y="18" font-size="12.5" font-weight="800" fill="#0f766e" text-anchor="middle">Cây nhị phân HOÀN CHỈNH (5 nút)</text>
  <g stroke="#0f766e" stroke-width="1.8">
    <line x1="450" y1="45" x2="390" y2="95"/><line x1="450" y1="45" x2="510" y2="95"/>
    <line x1="390" y1="95" x2="360" y2="148"/><line x1="390" y1="95" x2="420" y2="148"/>
  </g>
  <g stroke="#0f766e" stroke-width="1.8" fill="#f0fdfa">
    <circle cx="450" cy="45" r="14"/><circle cx="390" cy="95" r="14"/><circle cx="510" cy="95" r="14"/>
    <circle cx="360" cy="148" r="14"/><circle cx="420" cy="148" r="14"/>
  </g>
  <circle cx="480" cy="148" r="13" fill="none" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <circle cx="540" cy="148" r="13" fill="none" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <g font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">
    <text x="450" y="45">1</text><text x="390" y="95">2</text><text x="510" y="95">3</text>
    <text x="360" y="148">4</text><text x="420" y="148">5</text>
  </g>
  <text x="450" y="176" font-size="11" fill="#475569" text-anchor="middle">Mức cuối dồn kín sang TRÁI → lưu mảng không lỗ hổng!</text>
</svg>
</div>`;

const SVG_AVL_ROTATIONS = `
<div class="svg-box">
<svg viewBox="0 0 660 220" width="660" height="220" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- LL -> Right Rotate -->
  <text x="138" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Lệch thẳng (LL) → Xoay PHẢI 1 lần</text>
  <g stroke="#b91c1c" stroke-width="1.8"><line x1="82" y1="48" x2="52" y2="96"/><line x1="52" y1="96" x2="24" y2="144"/></g>
  <g stroke="#b91c1c" stroke-width="1.6" fill="#fee2e2">
    <circle cx="82" cy="48" r="13.5"/><circle cx="52" cy="96" r="13.5"/><circle cx="24" cy="144" r="13.5"/>
  </g>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="82" y="48">30</text><text x="52" y="96">20</text><text x="24" y="144">10</text>
  </g>
  <text x="100" y="42" font-size="9" font-weight="800" fill="#b91c1c">+2</text>

  <line x1="108" y1="98" x2="132" y2="98" stroke="#0f766e" stroke-width="2"/>
  <polygon points="137,98 129,94 129,102" fill="#0f766e"/>
  <text x="122" y="88" font-size="8.5" font-weight="700" fill="#0f766e" text-anchor="middle">Xoay P</text>

  <g stroke="#0f766e" stroke-width="1.8"><line x1="196" y1="68" x2="162" y2="122"/><line x1="196" y1="68" x2="230" y2="122"/></g>
  <g stroke="#0f766e" stroke-width="1.6" fill="#ccfbf1">
    <circle cx="196" cy="68" r="13.5"/><circle cx="162" cy="122" r="13.5"/><circle cx="230" cy="122" r="13.5"/>
  </g>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="196" y="68">20</text><text x="162" y="122">10</text><text x="230" y="122">30</text>
  </g>
  <text x="138" y="196" font-size="10.5" fill="#475569" text-anchor="middle">Nút GIỮA (20) nhảy lên làm gốc!</text>

  <line x1="262" y1="14" x2="262" y2="206" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- LR -> 2-step Double Rotation -->
  <text x="462" y="18" font-size="12" font-weight="800" fill="#b45309" text-anchor="middle">Lệch gấp khúc (LR) → Xoay KÉP 2 bước</text>
  <!-- Step 0: LR bent -->
  <g stroke="#b45309" stroke-width="1.8"><line x1="322" y1="48" x2="288" y2="96"/><line x1="288" y1="96" x2="322" y2="144"/></g>
  <g stroke="#b45309" stroke-width="1.6" fill="#fef3c7">
    <circle cx="322" cy="48" r="13.5"/><circle cx="288" cy="96" r="13.5"/><circle cx="322" cy="144" r="13.5"/>
  </g>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="322" y="48">30</text><text x="288" y="96">10</text><text x="322" y="144">20</text>
  </g>
  <text x="305" y="172" font-size="9.5" fill="#b45309" font-weight="700" text-anchor="middle">Gấp khúc LR</text>

  <!-- Arrow Step 1 -->
  <line x1="344" y1="98" x2="376" y2="98" stroke="#b45309" stroke-width="2"/>
  <polygon points="381,98 373,94 373,102" fill="#b45309"/>
  <text x="362" y="84" font-size="8.5" font-weight="800" fill="#b45309" text-anchor="middle">B1: Xoay T</text>
  <text x="362" y="114" font-size="8.5" fill="#b45309" text-anchor="middle">tại nút 10</text>

  <!-- Step 1: Straightened LL -->
  <g stroke="#4338ca" stroke-width="1.8"><line x1="452" y1="48" x2="424" y2="96"/><line x1="424" y1="96" x2="396" y2="144"/></g>
  <g stroke="#4338ca" stroke-width="1.6" fill="#eef2ff">
    <circle cx="452" cy="48" r="13.5"/><circle cx="424" cy="96" r="13.5"/><circle cx="396" cy="144" r="13.5"/>
  </g>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="452" y="48">30</text><text x="424" y="96">20</text><text x="396" y="144">10</text>
  </g>
  <text x="425" y="172" font-size="9.5" fill="#4338ca" font-weight="700" text-anchor="middle">Đã thẳng (LL)!</text>

  <!-- Arrow Step 2 -->
  <line x1="472" y1="98" x2="504" y2="98" stroke="#0f766e" stroke-width="2"/>
  <polygon points="509,98 501,94 501,102" fill="#0f766e"/>
  <text x="490" y="84" font-size="8.5" font-weight="800" fill="#0f766e" text-anchor="middle">B2: Xoay P</text>
  <text x="490" y="114" font-size="8.5" fill="#0f766e" text-anchor="middle">tại nút 30</text>

  <!-- Step 2: Balanced -->
  <g stroke="#0f766e" stroke-width="1.8"><line x1="582" y1="68" x2="544" y2="122"/><line x1="582" y1="68" x2="620" y2="122"/></g>
  <g stroke="#0f766e" stroke-width="1.6" fill="#ccfbf1">
    <circle cx="582" cy="68" r="13.5"/><circle cx="544" cy="122" r="13.5"/><circle cx="620" cy="122" r="13.5"/>
  </g>
  <g font-size="10.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="582" y="68">20</text><text x="544" y="122">10</text><text x="620" y="122">30</text>
  </g>
  <text x="582" y="172" font-size="9.5" fill="#0f766e" font-weight="700" text-anchor="middle">Cân bằng!</text>

  <text x="462" y="196" font-size="10.5" fill="#475569" text-anchor="middle">Mẹo thần thánh: Luôn lấy giá trị TRUNG VỊ (20) đưa lên đỉnh!</text>
</svg>
</div>`;

const SVG_GEN_TO_BIN = `
<div class="svg-box">
<svg viewBox="0 0 650 185" width="650" height="185" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <text x="120" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Cây tổng quát (cấp d = 3)</text>
  <g stroke="#4338ca" stroke-width="1.7">
    <line x1="120" y1="45" x2="50" y2="100"/><line x1="120" y1="45" x2="120" y2="100"/><line x1="120" y1="45" x2="190" y2="100"/>
    <line x1="50" y1="100" x2="30" y2="155"/><line x1="50" y1="100" x2="80" y2="155"/>
  </g>
  <g stroke="#4338ca" stroke-width="1.6" fill="#eef2ff">
    <circle cx="120" cy="45" r="14"/><circle cx="50" cy="100" r="14"/><circle cx="120" cy="100" r="14"/>
    <circle cx="190" cy="100" r="14"/><circle cx="30" cy="155" r="14"/><circle cx="80" cy="155" r="14"/>
  </g>
  <g font-size="11.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="120" y="45">A</text><text x="50" y="100">B</text><text x="120" y="100">C</text>
    <text x="190" y="100">D</text><text x="30" y="155">E</text><text x="80" y="155">F</text>
  </g>

  <text x="255" y="98" font-size="18" font-weight="800" fill="#0f766e">→</text>

  <text x="455" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Cây nhị phân (Trái = Con đầu, Phải = Em kề)</text>
  <g stroke-width="1.8">
    <line x1="385" y1="45" x2="340" y2="95" stroke="#4338ca"/>
    <line x1="340" y1="95" x2="305" y2="148" stroke="#4338ca"/>
    <line x1="340" y1="95" x2="410" y2="115" stroke="#b45309"/>
    <line x1="410" y1="115" x2="480" y2="140" stroke="#b45309"/>
    <line x1="305" y1="148" x2="360" y2="165" stroke="#b45309"/>
  </g>
  <g stroke="#0f766e" stroke-width="1.6" fill="#f0fdfa">
    <circle cx="385" cy="45" r="14"/><circle cx="340" cy="95" r="14"/><circle cx="305" cy="148" r="14"/>
    <circle cx="410" cy="115" r="14"/><circle cx="480" cy="140" r="14"/><circle cx="360" cy="165" r="14"/>
  </g>
  <g font-size="11.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="385" y="45">A</text><text x="340" y="95">B</text><text x="305" y="148">E</text>
    <text x="410" y="115">C</text><text x="480" y="140">D</text><text x="360" y="165">F</text>
  </g>
  <text x="515" y="65" font-size="11" fill="#4338ca" font-weight="700">— Trái: Con đầu</text>
  <text x="515" y="85" font-size="11" fill="#b45309" font-weight="700">— Phải: Em kế cận</text>
</svg>
</div>`;

// ---------- NỘI DUNG SÂU TỪNG CHUYÊN ĐỀ (1 → 5) ----------
window.DSA_THEORY_DEEP.complexity = {
  essence: `
    <p><strong>Tại sao phải học Big-O thay vì bấm giờ chạy bằng giây?</strong> Vì cùng 1 đoạn code, chạy trên máy mạnh mất 0.1 giây nhưng máy yếu mất 2 giây. Do đó khoa học máy tính đo <em>tốc độ phình to của số phép toán</em> khi kích thước đầu vào <code>n</code> tăng lên rất lớn.</p>
    <p><strong>Bản chất 1 câu của Big-O:</strong> Bỏ qua các hằng số nhỏ lẻ, chỉ giữ lại <em>số hạng tăng nhanh nhất</em>. Nếu <code>n</code> tăng lên 1.000.000, thì giữa <code>2n + 50</code> và <code>0.01n<sup>2</sup></code>, hàm <code>n<sup>2</sup></code> vẫn chậm hơn hàng nghìn lần — đó là lý do ta chỉ quan tâm bậc tăng trưởng.</p>
  `,
  mechanics: `
    <h4>1. Quy trình 5 bước phân tích &amp; thiết kế giải thuật</h4>
    <ol>
      <li><strong>Phân tích bài toán:</strong> Xác định Input (dữ liệu vào), Output (kết quả cần ra) và điều kiện biên (mảng rỗng, n=1, số âm...).</li>
      <li><strong>Chọn Cấu trúc dữ liệu (CTDL):</strong> Bài toán hay tra cứu ngẫu nhiên thì chọn Mảng/Hash; hay chèn xóa đầu/giữa thì chọn DSLK; có thứ tự vào-ra thì chọn Stack/Queue.</li>
      <li><strong>Thiết kế thuật toán:</strong> Phác thảo từng bước rõ ràng (mã giả / lưu đồ), đảm bảo đủ <strong>5 tính chất</strong>: <em>Input, Output, Xác định (không mơ hồ), Dừng (hữu hạn bước), Hiệu quả (thực hiện được)</em>.</li>
      <li><strong>Chứng minh đúng &amp; Đánh giá độ phức tạp:</strong> Kiểm tra bất biến vòng lặp, tính thời gian <code>T(n)</code> và bộ nhớ <code>S(n)</code> ở trường hợp xấu nhất.</li>
      <li><strong>Cài đặt &amp; Kiểm thử:</strong> Viết code C, chạy test thường + test biên.</li>
    </ol>

    <h4>2. Bản chất cách tính nhanh theo "Lệnh tích cực" &amp; Bước nhảy vòng lặp</h4>
    <p>Bạn <strong>không cần đếm từng dòng code</strong>! Chỉ cần tìm <strong>lệnh tích cực</strong> (lệnh nằm sâu nhất, chạy nhiều lần nhất) rồi hỏi: <em>"Nó chạy bao nhiêu lần theo n?"</em></p>
    <ul>
      <li><strong>Bước nhảy CỘNG / TRỪ hằng số (<code>i += c</code>):</strong> Đi bộ từng bước đều từ 0 đến n → mất <code>n / c</code> bước → <strong>O(n)</strong>.</li>
      <li><strong>Bước nhảy NHÂN / CHIA hằng số (<code>i *= k</code> hoặc <code>i /= k</code>):</strong> Giống như chặt đôi tờ giấy liên tục. Sau <code>t</code> bước, giá trị đạt <code>k<sup>t</sup> = n</code> → <code>t = log<sub>k</sub>(n)</code> → <strong>O(log n)</strong>. <em>(Ví dụ Đề 2024.1 Câu 29: <code>i /= 3</code> → log<sub>3</sub>(N) = O(log N).)</em></li>
      <li><strong>Điều kiện <code>i * i &lt;= n</code> với <code>i++</code>:</strong> Vòng lặp dừng khi <code>i = √n</code> → <strong>O(√n)</strong>.</li>
      <li><strong>Hai vòng lặp nối tiếp nhau (không lồng):</strong> Lấy cái lớn hơn: <code>O(n) + O(n<sup>2</sup>) = O(n<sup>2</sup>)</code>.</li>
      <li><strong>Hai vòng lặp lồng nhau ĐỘC LẬP:</strong> Nhân lại: ngoài chạy <code>n</code> lần, mỗi lần trong chạy <code>m</code> lần → <strong>O(n · m)</strong>.</li>
      <li><strong>Vòng lặp trong PHỤ THUỘC biến ngoài (RẤT HAY THI — PHẢI VIẾT TỔNG RA!):</strong>
        <ul>
          <li><code>for (i=1..n) for (j=1..i)</code> → Tổng = <code>1 + 2 + 3 + ... + n = n(n+1)/2</code> → <strong>O(n<sup>2</sup>)</strong>.</li>
          <li><code>for (i=1..n) { j=i; while(j&gt;1) j/=2; }</code> <em>(Đề 2025.1 Câu 28)</em> → Tổng = <code>log(1) + log(2) + ... + log(n) = log(n!)</code> → <strong>O(n log n)</strong>.</li>
          <li><code>for (i=1; i&lt;=n; i*=2) for (j=1; j&lt;=i; j++)</code> → Tổng = <code>1 + 2 + 4 + 8 + ... + n = 2n - 1</code> → <strong>O(n)</strong>! (Vì cấp số nhân công bội 2 có tổng chỉ xấp xỉ gấp đôi số hạng cuối!)</li>
        </ul>
      </li>
    </ul>
    ${SVG_GROWTH_CURVES}
  `,
  traps: `
    <ul>
      <li><strong>Bẫy <code>if (i == K)</code> trong vòng lặp (Đề 2015 Câu 1):</strong> Vòng <code>for (j=0..n)</code> nằm bên trong vòng <code>for (i=0..m)</code> nhưng bị bọc bởi <code>if (i == K)</code> → nó chỉ được chạy <strong>tối đa 1 lần duy nhất</strong>! Độ phức tạp là <strong>O(m + n)</strong>, KHÔNG phải O(m·n)!</li>
      <li><strong>Nhầm thứ tự tăng trưởng:</strong> Nhớ câu thần chú từ nhanh → chậm: <code>1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n<sup>2</sup> &lt; n<sup>3</sup> &lt; 2<sup>n</sup> &lt; n!</code>.</li>
    </ul>
  `,
  summaryHtml: `
    <table class="dsa-table full-width">
      <thead><tr><th class="left">Mẫu code hay gặp</th><th>Công thức đếm</th><th>Kết quả</th></tr></thead>
      <tbody>
        <tr><td class="left"><code>for (i = N; i &gt; 1; i /= 3)</code></td><td>log<sub>3</sub>(N)</td><td><strong>O(log N)</strong></td></tr>
        <tr><td class="left"><code>for (i=1..n) { for (j=i; j&gt;1; j/=2) }</code></td><td>Σ log<sub>2</sub>(i)</td><td><strong>O(n log n)</strong></td></tr>
        <tr><td class="left"><code>for (i=1..n; i*=2) for (j=1..i; j++)</code></td><td>1+2+4+...+n = 2n-1</td><td><strong>O(n)</strong></td></tr>
        <tr><td class="left"><code>for (i=0..m) { if (i==K) for (j=0..n)... }</code></td><td>m + n</td><td><strong>O(m + n)</strong></td></tr>
      </tbody>
    </table>
  `
};

window.DSA_THEORY_DEEP.storage = {
  essence: `
    <p><strong>Hình dung đời thực để nhớ bản chất mãi mãi:</strong></p>
    <ul>
      <li><strong>Mảng (Lưu trữ tuần tự) = Dãy phòng khách sạn liền kề nhau:</strong> Biết phòng 0 ở địa chỉ <code>0x1000</code>, mỗi phòng rộng 4 byte → muốn vào phòng 100 chỉ cần tính <code>0x1000 + 100×4</code> là nhảy thẳng tới ngay (<strong>O(1)</strong>). Nhưng nếu muốn nhét thêm 1 người vào phòng 0 thì toàn bộ 100 người phía sau phải dọn đồ lùi 1 phòng (<strong>O(n)</strong>)!</li>
      <li><strong>Danh sách liên kết (Móc nối) = Trò chơi truy tìm kho báu:</strong> Mỗi nút (Node) nằm ở 1 chỗ bất kỳ trong RAM và cầm 1 tờ giấy (con trỏ <code>next</code>) ghi địa chỉ nút tiếp theo. Muốn chèn/xóa chỉ cần sửa địa chỉ trên tờ giấy (<strong>O(1)</strong>), nhưng muốn tìm nút thứ 100 thì bắt buộc phải đi bộ lần lượt từ nút 1 → 2 → ... → 100 (<strong>O(n)</strong>)!</li>
    </ul>
    ${SVG_RAM_VS_LL}
  `,
  mechanics: `
    <h4>1. Tính địa chỉ ô nhớ mảng trong C (Cực hay thi trắc nghiệm!)</h4>
    <ul>
      <li>Mảng 1 chiều: <code>&amp;a[i] = &amp;a[0] + i × sizeof(kiểu)</code>. Nói tổng quát hơn: <code>&amp;a[k] = &amp;a[m] + (k - m) × sizeof(kiểu)</code>.</li>
      <li><strong>Ví dụ Đề 2024.1 Câu 14 &amp; 2022.1 Câu 5:</strong> <code>char</code> chiếm 1 byte, <code>short</code> chiếm 2 byte, <code>int</code> chiếm 4 byte. Ngoài ra trong C: <code>arr[i]</code> hoàn toàn tương đương <code>*(arr + i)</code> và <code>*(i + arr)</code>; còn chuỗi <code>char s[] = "Hello";</code> tốn <strong>6 byte</strong> (vì luôn có thêm ký tự kết thúc <code>'\\0'</code>)!</li>
      <li>Mảng 2 chiều <code>A[M][N]</code> trong C lưu <strong>theo từng hàng (Row-major)</strong>: hết hàng 0 (gồm <code>N</code> phần tử) mới tới hàng 1 → <code>Addr(A[i][j]) = Base + (i × N + j) × sizeof(T)</code>.</li>
    </ul>

    <h4>2. Bản chất 3 loại DSLK &amp; Vai trò con trỏ <code>tail</code></h4>
    <ul>
      <li><strong>DSLK đơn (<code>data, next</code>):</strong> Chỉ đi xuôi 1 chiều. Chèn/xóa đầu <strong>O(1)</strong>. Nếu chỉ giữ <code>head</code>, chèn cuối phải duyệt hết danh sách (O(n)); nếu giữ thêm con trỏ <strong><code>tail</code></strong> thì chèn cuối thành <strong>O(1)</strong> (<code>tail->next = p; tail = p;</code>). <em>Tuy nhiên xóa cuối ở DSLK đơn vẫn là O(n)</em> vì cần tìm nút đứng <strong>trước</strong> <code>tail</code>!</li>
      <li><strong>DSLK đôi (<code>prev, data, next</code>):</strong> Mỗi nút biết cả người đứng trước lẫn đứng sau. Nhờ đó khi đã có con trỏ <code>p</code> trỏ tới 1 nút giữa danh sách, ta nối thẳng <code>p->prev->next = p->next</code> và <code>p->next->prev = p->prev</code> → xóa trong <strong>O(1)</strong>!</li>
      <li><strong>DSLK vòng:</strong> <code>tail->next = head</code> (không có NULL). Duyệt phải dùng <code>do { ... p = p->next; } while (p != head);</code> để không lặp vô hạn.</li>
    </ul>

    <h4>3. Tại sao trong ngôn ngữ C phải dùng con trỏ cấp 2 (<code>Node **head</code>)?</h4>
    <p>Ngôn ngữ C <strong>luôn truyền tham trị (copy giá trị)</strong> và KHÔNG có ký hiệu tham chiếu <code>Node*&amp;</code> của C++. Khi bạn gọi <code>insertHead(head, 10)</code>, hàm chỉ nhận 1 <em>bản sao</em> của biến <code>head</code> — bạn có đổi bản sao đó trỏ sang nút mới thì biến <code>head</code> ở <code>main()</code> vẫn đứng yên ở chỗ cũ! Muốn sửa được giá trị của biến con trỏ <code>head</code>, ta phải truyền <strong>địa chỉ của biến <code>head</code></strong> (<code>&amp;head</code>) vào tham số <code>Node **head</code>, rồi sửa bằng <code>*head = newNode;</code> (hoặc cách 2: cho hàm <code>return newHead;</code>).</p>
    ${SVG_DOUBLE_POINTER}
  `,
  traps: `
    <ul>
      <li><strong>Chết vì nối con trỏ sai thứ tự:</strong> Khi chèn <code>q</code> sau <code>p</code>, PHẢI nối đuôi mới trước (<code>q->next = p->next;</code>) rồi mới bẻ <code>p->next = q;</code>. Nếu viết ngược lại thì <code>p->next</code> bị ghi đè mất luôn phần sau!</li>
      <li><strong>Mẹo xóa nút <code>X</code> khi KHÔNG có <code>head</code> (Đề 2024.1 Câu 13):</strong> Không biết nút đứng trước <code>X</code> thì làm sao xóa? <em>Bản chất:</em> Biến <code>X</code> thành bản sao của nút đứng ngay sau nó (<code>X->data = X->next->data</code>), rồi xóa nút đứng sau đó! Chỉ làm được nếu <strong><code>X</code> không phải nút cuối</strong>!</li>
      <li><strong>Nhớ kiểm tra <code>NULL</code> trước khi truy cập <code>-></code></strong> và luôn giải phóng bằng <code>free(del)</code> sau khi tách nút ra khỏi danh sách.</li>
    </ul>
  `,
  summaryHtml: `
    <table class="dsa-table full-width">
      <thead><tr><th class="left">Thao tác</th><th>Mảng</th><th>DSLK đơn (chỉ head)</th><th>DSLK đơn (head+tail)</th><th>DSLK đôi</th></tr></thead>
      <tbody>
        <tr><td class="left">Truy cập phần tử thứ i</td><td><strong>O(1)</strong></td><td>O(n)</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td class="left">Chèn / Xóa đầu</td><td>O(n)</td><td><strong>O(1)</strong></td><td><strong>O(1)</strong></td><td><strong>O(1)</strong></td></tr>
        <tr><td class="left">Chèn cuối</td><td>O(1)</td><td>O(n)</td><td><strong>O(1)</strong></td><td><strong>O(1)</strong></td></tr>
        <tr><td class="left">Xóa nút <code>p</code> đã biết con trỏ</td><td>O(n)</td><td>O(n) <em>(O(1) nếu p≠cuối)</em></td><td>O(n)</td><td><strong>O(1)</strong></td></tr>
      </tbody>
    </table>
  `
};

window.DSA_THEORY_DEEP.linear = {
  essence: `
    <p><strong>Stack và Queue thực chất chỉ là Danh sách bị "khóa bớt cửa ra vào" để phục vụ 2 quy luật ngược nhau:</strong></p>
    <ul>
      <li><strong>Ngăn xếp (Stack — LIFO: Vào sau, Ra trước):</strong> Tưởng tượng <strong>chồng đĩa rửa bát</strong> hoặc <strong>nút Back trình duyệt</strong>. Bạn chỉ có thể đặt đĩa mới lên trên cùng (<code>Push</code>) và nhấc đĩa trên cùng ra (<code>Pop</code>). Vì vậy Stack có siêu năng lực tự nhiên là <strong>ĐẢO NGƯỢC THỨ TỰ</strong> và <strong>GHI NHỚ CÔNG VIỆC ĐANG LÀM DỞ</strong>!</li>
      <li><strong>Hàng đợi (Queue — FIFO: Vào trước, Ra trước):</strong> Tưởng tượng <strong>xếp hàng mua vé</strong>. Người đến mới đứng vào đuôi hàng (<code>enQueue</code> ở <code>rear</code>), người đứng đầu hàng được phục vụ trước (<code>deQueue</code> ở <code>front</code>). Công bằng tuyệt đối theo thứ tự đến!</li>
    </ul>
  `,
  mechanics: `
    <h4>1. Hiểu tận gốc Hàng đợi vòng (Circular Queue) &amp; Tràn giả</h4>
    <p>Khi cài Queue bằng mảng thẳng <code>a[0..MAX-1]</code>, mỗi lần <code>deQueue</code> chỉ số <code>front</code> tiến sang phải, bỏ lại các ô trống ở đầu mảng. Khi <code>rear</code> chạm <code>MAX - 1</code>, mảng báo đầy dù thực tế đầu mảng còn rất nhiều ô trống — đó gọi là <strong>tràn giả (False Overflow)</strong>. Hàng đợi vòng uốn mảng thẳng thành vòng tròn bằng phép chia lấy dư <code>% MAX</code>:</p>
    ${SVG_CIRCULAR_QUEUE}

    <h4>2. Hiểu bản chất 2 ứng dụng hay thi nhất của Stack</h4>
    <ul>
      <li><strong>Đổi cơ số (VD đổi 13 sang nhị phân):</strong> Khi chia liên tiếp cho 2, số dư đầu tiên (<code>13 % 2 = 1</code>) là <em>chữ số cuối cùng (hàng đơn vị)</em>, số dư cuối cùng mới là chữ số đầu tiên. Do ta cần in ngược lại các số dư → đẩy vào Stack rồi Pop ra!</li>
      <li><strong>Chuyển Trung tố → Hậu tố (VD <code>2*x + 3*y - 5/z</code>):</strong>
        <br><em>Tại sao cần Stack toán tử?</em> Khi quét từ trái sang phải, gặp <code>+</code> bạn <strong>chưa dám cộng ngay</strong> vì lỡ phía sau có phép <code>*</code> ưu tiên cao hơn! Nên bạn tạm cất <code>+</code> vào Stack. Nguyên tắc duy nhất cần nhớ:
        <ol>
          <li>Gặp <strong>số/biến</strong>: viết thẳng ra kết quả.</li>
          <li>Gặp <strong><code>(</code></strong>: đẩy vào Stack làm vách ngăn. Gặp <strong><code>)</code></strong>: rút hết toán tử trong Stack ra cho tới khi gặp <code>(</code> rồi vứt <code>(</code> đi.</li>
          <li>Gặp <strong>toán tử <code>op</code></strong>: nếu đỉnh Stack có toán tử ưu tiên <strong>lớn hơn hoặc bằng</strong> <code>op</code> (<code>* /</code> &gt; <code>+ -</code>), nghĩa là phép toán cũ đó <em>được làm trước</em> → rút nó ra kết quả rồi mới đẩy <code>op</code> vào!</li>
        </ol>
      </li>
      <li><strong>Tính giá trị Hậu tố:</strong> Quét trái → phải: gặp số thì <code>Push</code>; gặp toán tử <code>op</code> thì <code>Pop</code> số thứ nhất là <strong>toán hạng PHẢI <code>b</code></strong>, <code>Pop</code> số thứ hai là <strong>toán hạng TRÁI <code>a</code></strong>, tính <code>a op b</code> rồi <code>Push</code> lại!</li>
    </ul>
    ${SVG_INFIX_POSTFIX}

    <h4>3. Hàng đợi ưu tiên (Priority Queue)</h4>
    <p>Đôi khi không thể "đến trước phục vụ trước" — ví dụ <strong>phòng cấp cứu bệnh viện</strong>: bệnh nhân nguy kịch đến sau vẫn phải khám trước người cảm nhẹ! Mỗi phần tử có khóa ưu tiên; <code>deQueue</code> luôn rút phần tử ưu tiên cao nhất. Cài hiệu quả nhất bằng <strong>Heap</strong> (thêm/rút đều <strong>O(log n)</strong>).</p>
  `,
  traps: `
    <ul>
      <li><strong>Bẫy sức chứa tối đa N (Đề 2024.1 Câu 1 &amp; Câu 19):</strong> Khi Stack/Queue có kích thước cố định <code>N = 6</code> đang chứa 5 phần tử, thêm phần tử thứ 6 thì ĐẦY, thêm phần tử thứ 7 sẽ <strong>BỊ TỪ CHỐI (không vào được!)</strong>. Rất nhiều bạn quên check <code>N</code> rồi cộng luôn phần tử thứ 7 là sai ngay!</li>
      <li><strong>Bẫy thứ tự phép trừ/chia khi tính Hậu tố:</strong> Với <code>6 3 /</code>, Push 6 rồi Push 3 (đỉnh là 3). Pop lần 1 lấy <code>b = 3</code>, Pop lần 2 lấy <code>a = 6</code> → tính <code>6 / 3 = 2</code> (đừng lấy <code>3 / 6</code>!).</li>
    </ul>
  `,
  summaryHtml: `
    <table class="dsa-table full-width">
      <thead><tr><th class="left">Cấu trúc</th><th>Nguyên tắc</th><th class="left">Cài bằng DSLK tối ưu O(1)</th><th class="left">Ứng dụng điển hình</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>Stack</strong></td><td>LIFO</td><td class="left">Thêm &amp; Xóa đều ở <code>head</code></td><td class="left">Đổi cơ số, Hậu tố, NGOẶC, Back/Forward web, DFS, Khử đệ quy</td></tr>
        <tr><td class="left"><strong>Queue</strong></td><td>FIFO</td><td class="left">Thêm ở <code>tail</code>, Xóa ở <code>head</code></td><td class="left">BFS, Hàng đợi in/CPU, Bộ đệm</td></tr>
        <tr><td class="left"><strong>Priority Queue</strong></td><td>Ưu tiên cao nhất ra trước</td><td class="left">Cài bằng <strong>Heap</strong> (O(log n))</td><td class="left">Bệnh nhân cấp cứu, Dijkstra, Prim</td></tr>
      </tbody>
    </table>
  `
};

window.DSA_THEORY_DEEP.recursion = {
  essence: `
    <p><strong>Bản chất thực sự của Đệ quy:</strong> Không có phép màu nào cả — đệ quy chỉ là chiến lược <em>"ủy quyền việc nhỏ hơn cho phiên bản giống hệt mình, và đợi nó báo cáo kết quả về"</em>. Khi máy tính chạy hàm đệ quy, hệ điều hành tự động dùng một <strong>Ngăn xếp lời gọi (Call Stack)</strong>: mỗi lần gọi hàm con, máy cất trạng thái hàm cha vào Stack; chạm đáy (<strong>Base case</strong>) mới lần lượt mở ngược từng tầng lên để cộng dồn kết quả.</p>
  `,
  mechanics: `
    <h4>1. Hai quy tắc sống còn khi viết hoặc đọc hàm đệ quy</h4>
    <ol>
      <li><strong>Phải có Trường hợp cơ sở (Base case):</strong> Điểm dừng không gọi lại chính nó nữa (VD <code>if (n &lt;= 1) return 1;</code>). Thiếu nó → gọi vô hạn → tràn bộ nhớ <code>Stack Overflow</code>.</li>
      <li><strong>Tham số gọi đệ quy phải tiến dần về Base case:</strong> VD <code>n - 1</code> hoặc <code>n / 2</code>.</li>
    </ol>

    <h4>2. Cách truy vết hàm đệ quy không bao giờ nhầm khi đi thi</h4>
    <p>Đừng tính nhẩm trong đầu! Hãy vẽ nhanh <strong>Cây gọi hàm</strong> từ gốc xuống lá, rồi cộng từ dưới lá lên:</p>
    <ul>
      <li><strong>Ví dụ Đề 2024.2 Câu 29:</strong> <code>count(n) { if (n &lt;= 1) return 1; return count(n-1) + count(n-1); }</code>. Hỏi <strong>tổng số lần gọi hàm</strong> khi chạy <code>count(4)</code>?
        <br>Mỗi nút n&gt;1 đẻ ra 2 nhánh con → tạo cây nhị phân đầy đủ cao 4: mức 1 có <code>1</code> lời gọi (<code>count(4)</code>), mức 2 có <code>2</code>, mức 3 có <code>4</code>, mức 4 có <code>8</code> → Tổng = <code>1 + 2 + 4 + 8 = 2<sup>4</sup> - 1 = 15</code> lần!</li>
      <li><strong>Tại sao Fibonacci đệ quy có Thời gian O(2<sup>n</sup>) nhưng Không gian chỉ O(n)?</strong>
        <br>Vì máy tính chạy <em>xong hẳn nhánh trái</em> rồi giải phóng Stack của nhánh trái xong mới sang nhánh phải! Tại mọi thời điểm, trên Call Stack chỉ chứa tối đa <strong>chiều sâu 1 nhánh dài nhất</strong> (<code>n</code> khung hàm) → Không gian = <strong>O(n)</strong>!</li>
    </ul>
    ${SVG_RECURSION_TREE}

    <h4>3. Hiểu bản chất Định lý Thợ (Master Theorem) — Không cần học vẹt!</h4>
    <p>Cho phương trình chia để trị <code>T(n) = a·T(n/b) + f(n)</code> (chia thành <code>a</code> bài toán con cỡ <code>n/b</code>, chi phí gộp ở mỗi nút là <code>f(n)</code>). Tổng số lá của cây đệ quy sẽ cỡ <code>n<sup>log<sub>b</sub>a</sup></code>. Chỉ có 3 kịch bản thi nhau xem <strong>ai nặng hơn</strong>:</p>
    <ul>
      <li><strong>Lá nặng hơn gốc</strong> (<code>f(n)</code> nhỏ hơn <code>n<sup>log<sub>b</sub>a</sup></code>): tổng chi phí nằm ở đám lá → <code>T(n) = Θ(n<sup>log<sub>b</sub>a</sup>)</code>. <em>(VD duyệt cây: <code>2T(n/2) + 1</code> → lá cỡ <code>n<sup>1</sup> = n</code> thắng 1 → <strong>O(n)</strong>.)</em></li>
      <li><strong>Gốc và lá ngang sức</strong> (<code>f(n) = Θ(n<sup>log<sub>b</sub>a</sup>)</code>): mọi tầng đều tốn như nhau, có <code>log n</code> tầng → nhân thêm <code>log n</code>! <em>(VD MergeSort: <code>2T(n/2) + n</code> → cả gốc lẫn lá đều <code>n</code> → <strong>O(n log n)</strong>. Binary Search: <code>T(n/2) + 1</code> → lá <code>n<sup>0</sup> = 1</code> ngang gốc 1 → <strong>O(log n)</strong>.)</em></li>
      <li><strong>Gốc nặng hơn lá</strong> (<code>f(n)</code> lớn hơn <code>n<sup>log<sub>b</sub>a</sup></code>): gốc gánh hết → <code>T(n) = Θ(f(n))</code>.</li>
    </ul>

    <h4>4. Khử đệ quy</h4>
    <ul>
      <li><strong>Đệ quy tuyến tính / Đệ quy đuôi</strong> (chỉ gọi đệ quy 1 lần, VD giai thừa, tìm nhị phân): đổi thẳng sang <code>while</code> / <code>for</code> → bộ nhớ giảm từ <code>O(n)</code> xuống <strong>O(1)</strong>!</li>
      <li><strong>Đệ quy đa nhánh</strong> (duyệt cây, QuickSort): tự khai báo một <strong>Stack tường minh</strong> để làm thay việc của Call Stack hệ thống.</li>
    </ul>
  `,
  traps: `
    <ul>
      <li><strong>Đọc kỹ câu hỏi:</strong> Đề hỏi <em>"Giá trị trả về của hàm"</em> hay <em>"Tổng số lần gọi hàm"</em>! Với <code>count(4)</code> ở trên: <em>giá trị trả về</em> là <code>2<sup>3</sup> = 8</code>, nhưng <em>tổng số lần gọi hàm</em> là <code>2<sup>4</sup> - 1 = 15</code>!</li>
      <li><strong>Phép chia nguyên trong C:</strong> <code>5 / 2 = 2</code>, <code>10 / 3 = 3</code> (luôn cắt bỏ phần thập phân, không làm tròn!).</li>
    </ul>
  `,
  summaryHtml: `
    <table class="dsa-table full-width">
      <thead><tr><th class="left">Truy hồi kinh điển</th><th>Thời gian</th><th>Không gian Stack</th><th class="left">Ví dụ</th></tr></thead>
      <tbody>
        <tr><td class="left"><code>T(n) = T(n-1) + O(1)</code></td><td>O(n)</td><td>O(n)</td><td class="left">Giai thừa n!</td></tr>
        <tr><td class="left"><code>T(n) = T(n/2) + O(1)</code></td><td>O(log n)</td><td>O(log n)</td><td class="left">Tìm kiếm nhị phân</td></tr>
        <tr><td class="left"><code>T(n) = 2T(n/2) + O(n)</code></td><td>O(n log n)</td><td>O(log n)</td><td class="left">Merge Sort</td></tr>
        <tr><td class="left"><code>T(n) = 2T(n-1) + O(1)</code></td><td>O(2<sup>n</sup>)</td><td>O(n)</td><td class="left">Tháp Hà Nội</td></tr>
      </tbody>
    </table>
  `
};

window.DSA_THEORY_DEEP.trees = {
  essence: `
    <p><strong>Tại sao phải sinh ra Cây khi đã có Mảng và DSLK?</strong></p>
    <ul>
      <li>Mảng tìm nhanh O(log n) nhưng chèn/xóa chậm O(n). DSLK chèn/xóa nhanh O(1) nhưng tìm chậm O(n).</li>
      <li><strong>Cây nhị phân tìm kiếm (BST)</strong> dung hòa cả hai: chia đôi không gian tìm kiếm ở mỗi bước rẽ trái/phải giống Binary Search, đồng thời nối bằng con trỏ nên chèn/xóa cũng chỉ mất <strong>O(log n)</strong>!</li>
      <li>Và khi BST bị xui xẻo nhận dãy đã sắp xếp (VD 1, 2, 3, 4, 5) khiến nó lệch hẳn sang 1 bên thành cái gậy dài O(n), người ta chế ra <strong>Cây cân bằng AVL</strong>: hễ lệch quá 1 tầng là tự "xoay" lại ngay để bảo hành <strong>O(log n) vĩnh viễn</strong>!</li>
    </ul>
  `,
  mechanics: `
    <h4>1. Phân biệt trực quan Cây Đầy đủ vs Cây Hoàn chỉnh</h4>
    ${SVG_FULL_VS_COMPLETE}
    <p><strong>Chiều cao nhỏ nhất của cây có n nút:</strong> Nếu gốc ở mức 1 thì cây đầy đủ cao <code>h</code> chứa tối đa <code>2<sup>h</sup> - 1</code> nút. VD 15 nút → <code>2<sup>4</sup> - 1 = 15</code> → độ cao nhỏ nhất <code>h = 4</code> (hoặc bằng 3 nếu quy ước gốc mức 0).</p>

    <h4>2. Bản chất 3 phép duyệt cây &amp; Mẹo không bao giờ nhầm</h4>
    <p>Tên phép duyệt nói lên <strong>thời điểm bạn in nút GỐC (N)</strong> (còn Trái <code>L</code> luôn đi trước Phải <code>R</code>!):</p>
    <ul>
      <li><strong>Trước (Pre-order = <code>N</code> - L - R):</strong> Gặp gốc là in <em>trước</em>, rồi mới đi trái, rồi phải.</li>
      <li><strong>Giữa (In-order = L - <code>N</code> - R):</strong> Đi hết trái, quay lên in gốc ở <em>giữa</em>, rồi sang phải. <em>→ Trên BST, LNR LUÔN cho ra dãy TĂNG DẦN vì luôn in toàn bộ số nhỏ hơn trước gốc, rồi tới các số lớn hơn!</em></li>
      <li><strong>Sau (Post-order = L - R - <code>N</code>):</strong> Giải quyết hết con trái và con phải rồi mới in gốc <em>sau cùng</em> (dùng khi xóa cây hoặc tính biểu thức hậu tố!).</li>
    </ul>

    <h4>3. Bản chất thao tác XÓA nút trên BST (3 trường hợp)</h4>
    <ul>
      <li><strong>0 con (nút lá):</strong> Cắt đứt khỏi cha và <code>free()</code>.</li>
      <li><strong>1 con:</strong> Cho ông nội nhận thẳng cháu làm con (nối cha của nút bị xóa tới đứa con duy nhất của nó), rồi <code>free()</code>.</li>
      <li><strong>2 con (khó nhất — hiểu bản chất sẽ nhớ ngay!):</strong> Ta không thể cắt thẳng nút <code>X</code> vì nó kéo theo 2 nhánh con. Ta cần tìm 1 nút khác trong cây đưa lên thay vị trí <code>X</code> mà <strong>vẫn giữ nguyên luật Trái &lt; Gốc &lt; Phải</strong>. Chỉ có đúng 2 ứng viên hợp lệ:
        <br><strong>(1)</strong> <strong>Nút nhỏ nhất bên cây con PHẢI</strong> (đi sang phải 1 bước rồi đi tận cùng bên trái — In-order Successor), HOẶC
        <br><strong>(2)</strong> <strong>Nút lớn nhất bên cây con TRÁI</strong> (đi sang trái 1 bước rồi đi tận cùng bên phải — In-order Predecessor).
        <br><em>Tại sao xóa nút thế mạng này lại dễ?</em> Vì nó nằm tận cùng bên trái (hoặc phải) nên chắc chắn nó chỉ có tối đa <strong>1 con</strong> → rơi về TH 0 hoặc 1 con!</li>
    </ul>
    ${SVG_BST_DELETE_2}

    <h4>4. Bản chất Cây cân bằng AVL &amp; Mẹo xoay 3 giây</h4>
    <p>Tại mọi nút, hệ số cân bằng <code>BF = h(Trái) - h(Phải)</code> chỉ được phép thuộc <code>{-1, 0, +1}</code>. Sau khi chèn nút mới, đi ngược từ nút vừa chèn lên gốc tìm <strong>nút đầu tiên bị <code>|BF| = 2</code></strong> và nhìn hướng đi 2 bước về phía nút vừa chèn:</p>
    ${SVG_AVL_ROTATIONS}
    <ul>
      <li><strong>Lệch thẳng (LL hoặc RR):</strong> Xoay đơn 1 lần ngược chiều lệch (LL → Xoay Phải; RR → Xoay Trái).</li>
      <li><strong>Lệch gấp khúc (LR hoặc RL):</strong> Xoay kép 2 lần (bẻ thẳng ở nút con trước, rồi xoay đơn ở nút cha). <strong>Mẹo siêu nhanh khi làm trắc nghiệm:</strong> Lấy đúng 3 nút đang gây mất cân bằng, xếp theo thứ tự tăng dần — <em>nút ở GIỮA chắc chắn nhảy lên làm gốc</em>, nút nhỏ sang trái, nút lớn sang phải; các cây con thừa của chúng gắn lại theo đúng luật BST!</li>
    </ul>

    <h4>5. Cân bằng toàn cục bằng DSW &amp; Hai tính chất sâu của AVL (Đề Minh họa CK)</h4>
    <ul>
      <li><strong>Thuật toán DSW (Day–Stout–Warren — O(n) thời gian, O(1) bộ nhớ phụ):</strong> Cân bằng lại một BST bất kỳ theo 2 pha: <strong>Pha 1</strong> xoay phải liên tiếp biến BST thành "xương sống" (<em>Backbone / Vine</em> — cây lệch hoàn toàn sang phải, không có con trái); <strong>Pha 2</strong> thực hiện các đợt xoay trái có tính toán để nén thành cây cân bằng hoàn hảo. (Vì chỉ xoay nên duyệt LNR sau DSW vẫn ra tăng dần!)</li>
    </ul>
    ${SVG_DSW_ALGORITHM}
    <ul>
      <li><strong>Số nút tối thiểu của cây AVL cao h:</strong> <code>N(h) = N(h-1) + N(h-2) + 1</code> (tăng theo dãy Fibonacci → chứng minh chiều cao AVL luôn O(log n)).</li>
      <li><strong>Chèn vs Xóa trên AVL:</strong> Khi <em>chèn</em> chỉ cần tối đa 1 lần xoay đơn/kép (O(1) phép quay); nhưng khi <em>xóa</em>, mất cân bằng có thể lan ngược lên tận gốc → xấu nhất tốn <strong>O(log n) phép quay</strong>!</li>
    </ul>

    <h4>6. Bản chất chuyển Cây tổng quát cấp d → Cây nhị phân</h4>
    <p>Nếu mỗi nút cây tổng quát cấp <code>d</code> cấp hẳn <code>d</code> con trỏ (<code>d + 1</code> thành phần) sẽ lãng phí cực nhiều con trỏ <code>NULL</code> (với <code>n</code> nút thừa tận <code>n(d-1) + 1</code> con trỏ NULL!). Chuyển sang Cây nhị phân chỉ cần đúng 2 con trỏ/nút:</p>
    ${SVG_GEN_TO_BIN}
  `,
  traps: `
    <ul>
      <li><strong>Phân biệt "Chèn vào BST" vs "Chèn vào Cây nhị phân hoàn chỉnh" vs "Chèn vào AVL":</strong> Đề ET2100 ra cả 3 dạng! Đọc thật kỹ đề hỏi cây nào trước khi vẽ!</li>
      <li><strong>Chèn vào Cây hoàn chỉnh (Đề 2024.1 Câu 26, 2024.2 Câu 6):</strong> KHÔNG so sánh lớn nhỏ! Chỉ điền lần lượt từ trên xuống dưới, từ trái sang phải theo đúng thứ tự mảng!</li>
    </ul>
  `,
  summaryHtml: `
    <table class="dsa-table full-width">
      <thead><tr><th class="left">Loại cây</th><th>Tìm kiếm TB</th><th>Tìm kiếm xấu nhất</th><th class="left">Đặc điểm cốt lõi</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>BST thường</strong></td><td>O(log n)</td><td><strong>O(n)</strong> (suy biến)</td><td class="left">Trái &lt; Gốc &lt; Phải; LNR ra tăng dần</td></tr>
        <tr><td class="left"><strong>Cây AVL</strong></td><td>O(log n)</td><td><strong>O(log n)</strong></td><td class="left">BST tự cân bằng |h(L)-h(R)| ≤ 1 bằng 4 phép xoay</td></tr>
        <tr><td class="left"><strong>Cây TQ → NP</strong></td><td>—</td><td>—</td><td class="left">Con đầu tiên → Con trái; Em kế cận → Con phải</td></tr>
      </tbody>
    </table>
  `
};
