// Sổ tay Lý thuyết hiểu bản chất — Phần 1 (Chuyên đề 1 → 5)
window.DSA_THEORY_DEEP = window.DSA_THEORY_DEEP || {};

// ---------- SVG MINH HỌA TRỰC QUAN ----------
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
<svg viewBox="0 0 640 205" width="640" height="205" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <!-- LL -> Right Rotate -->
  <text x="155" y="18" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">Dạng thẳng (LL) → Xoay PHẢI 1 lần</text>
  <g stroke="#b91c1c" stroke-width="1.8"><line x1="95" y1="45" x2="60" y2="95"/><line x1="60" y1="95" x2="28" y2="145"/></g>
  <g stroke="#b91c1c" stroke-width="1.6" fill="#fee2e2">
    <circle cx="95" cy="45" r="14"/><circle cx="60" cy="95" r="14"/><circle cx="28" cy="145" r="14"/>
  </g>
  <g font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="95" y="45">30</text><text x="60" y="95">20</text><text x="28" y="145">10</text>
  </g>
  <text x="140" y="96" font-size="16" font-weight="800" fill="#0f766e">→</text>
  <g stroke="#0f766e" stroke-width="1.8"><line x1="225" y1="65" x2="185" y2="120"/><line x1="225" y1="65" x2="265" y2="120"/></g>
  <g stroke="#0f766e" stroke-width="1.6" fill="#ccfbf1">
    <circle cx="225" cy="65" r="14"/><circle cx="185" cy="120" r="14"/><circle cx="265" cy="120" r="14"/>
  </g>
  <g font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="225" y="65">20</text><text x="185" y="120">10</text><text x="265" y="120">30</text>
  </g>
  <text x="155" y="182" font-size="11" fill="#475569" text-anchor="middle">Nút GIỮA (20) nhảy lên làm gốc!</text>

  <line x1="315" y1="15" x2="315" y2="190" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- LR -> Left then Right -->
  <text x="480" y="18" font-size="12" font-weight="800" fill="#b45309" text-anchor="middle">Dạng gấp khúc (LR) → Bẻ thẳng rồi xoay (Kép)</text>
  <g stroke="#b45309" stroke-width="1.8"><line x1="395" y1="45" x2="355" y2="95"/><line x1="355" y1="95" x2="390" y2="145"/></g>
  <g stroke="#b45309" stroke-width="1.6" fill="#fef3c7">
    <circle cx="395" cy="45" r="14"/><circle cx="355" cy="95" r="14"/><circle cx="390" cy="145" r="14"/>
  </g>
  <g font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="395" y="45">30</text><text x="355" y="95">10</text><text x="390" y="145">20</text>
  </g>
  <text x="435" y="96" font-size="16" font-weight="800" fill="#0f766e">→</text>
  <g stroke="#0f766e" stroke-width="1.8"><line x1="540" y1="65" x2="495" y2="120"/><line x1="540" y1="65" x2="585" y2="120"/></g>
  <g stroke="#0f766e" stroke-width="1.6" fill="#ccfbf1">
    <circle cx="540" cy="65" r="14"/><circle cx="495" cy="120" r="14"/><circle cx="585" cy="120" r="14"/>
  </g>
  <g font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="540" y="65">20</text><text x="495" y="120">10</text><text x="585" y="120">30</text>
  </g>
  <text x="480" y="182" font-size="11" fill="#475569" text-anchor="middle">Mẹo thần thánh: Luôn lấy giá trị TRUNG VỊ (20) đưa lên đỉnh!</text>
</svg>
</div>`;

const SVG_GEN_TO_BIN = `
<div class="svg-box">
<svg viewBox="0 0 600 185" width="600" height="185" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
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

  <text x="260" y="98" font-size="18" font-weight="800" fill="#0f766e">→</text>

  <text x="440" y="18" font-size="12" font-weight="800" fill="#0f766e" text-anchor="middle">Cây nhị phân (Trái = Con đầu, Phải = Em kề)</text>
  <g stroke-width="1.8">
    <line x1="390" y1="45" x2="345" y2="95" stroke="#4338ca"/>
    <line x1="345" y1="95" x2="310" y2="148" stroke="#4338ca"/>
    <line x1="345" y1="95" x2="415" y2="115" stroke="#b45309"/>
    <line x1="415" y1="115" x2="485" y2="140" stroke="#b45309"/>
    <line x1="310" y1="148" x2="365" y2="165" stroke="#b45309"/>
  </g>
  <g stroke="#0f766e" stroke-width="1.6" fill="#f0fdfa">
    <circle cx="390" cy="45" r="14"/><circle cx="345" cy="95" r="14"/><circle cx="310" cy="148" r="14"/>
    <circle cx="415" cy="115" r="14"/><circle cx="485" cy="140" r="14"/><circle cx="365" cy="165" r="14"/>
  </g>
  <g font-size="11.5" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
    <text x="390" y="45">A</text><text x="345" y="95">B</text><text x="310" y="148">E</text>
    <text x="415" y="115">C</text><text x="485" y="140">D</text><text x="365" y="165">F</text>
  </g>
  <text x="530" y="65" font-size="11" fill="#4338ca" font-weight="700">— Trái: Con đầu</text>
  <text x="530" y="85" font-size="11" fill="#b45309" font-weight="700">— Phải: Em kế cận</text>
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
