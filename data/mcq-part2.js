const SVG_GRAPH_251_Q8 = `
<div class="svg-box">
<svg viewBox="0 0 380 230" width="380" height="230" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <g stroke="#64748b" stroke-width="2">
    <line x1="60" y1="35" x2="180" y2="35"/><line x1="180" y1="35" x2="300" y2="35"/>
    <line x1="60" y1="35" x2="60" y2="115"/><line x1="60" y1="35" x2="180" y2="115"/>
    <line x1="180" y1="35" x2="180" y2="115"/><line x1="300" y1="35" x2="180" y2="115"/>
    <line x1="300" y1="35" x2="300" y2="115"/><line x1="60" y1="115" x2="180" y2="115"/>
    <line x1="180" y1="115" x2="300" y2="115"/><line x1="60" y1="115" x2="60" y2="195"/>
    <line x1="60" y1="115" x2="180" y2="195"/><line x1="180" y1="115" x2="180" y2="195"/>
    <line x1="300" y1="115" x2="180" y2="195"/><line x1="60" y1="195" x2="180" y2="195"/>
  </g>
  <g font-size="12" font-weight="700" fill="#4338ca" text-anchor="middle">
    <text x="120" y="27">2</text><text x="240" y="27">1</text>
    <text x="46" y="78">4</text><text x="115" y="65">4</text>
    <text x="192" y="78">1</text><text x="245" y="65">2</text>
    <text x="314" y="78">5</text><text x="120" y="108">3</text>
    <text x="240" y="108">4</text><text x="46" y="158">5</text>
    <text x="115" y="146">3</text><text x="192" y="158">3</text>
    <text x="250" y="165">5</text><text x="120" y="212">6</text>
  </g>
  <g stroke="#4338ca" stroke-width="2" fill="#ffffff">
    <circle cx="60" cy="35" r="16"/><circle cx="180" cy="35" r="16"/><circle cx="300" cy="35" r="16"/>
    <circle cx="60" cy="115" r="16"/><circle cx="180" cy="115" r="16"/><circle cx="300" cy="115" r="16"/>
    <circle cx="60" cy="195" r="16"/><circle cx="180" cy="195" r="16"/>
  </g>
  <g font-size="13" font-weight="800" fill="#0f172a" text-anchor="middle" dominant-baseline="central">
    <text x="60" y="35">A</text><text x="180" y="35">B</text><text x="300" y="35">C</text>
    <text x="60" y="115">D</text><text x="180" y="115">E</text><text x="300" y="115">F</text>
    <text x="60" y="195">G</text><text x="180" y="195">H</text>
  </g>
</svg>
</div>`;

const SVG_GRAPH_251_Q10 = `
<div class="svg-box">
<svg viewBox="0 0 360 235" width="360" height="235" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
  <defs>
    <marker id="arr251" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4338ca"/>
    </marker>
  </defs>
  <g stroke="#4338ca" stroke-width="1.9" fill="none" marker-end="url(#arr251)">
    <path d="M 76 55 L 154 55"/>
    <path d="M 68 41 Q 170 -5 274 42"/>
    <path d="M 73 65 L 156 112"/>
    <path d="M 183 65 L 268 112"/>
    <path d="M 154 120 L 76 120"/>
    <path d="M 60 136 L 60 174"/>
    <path d="M 76 190 L 154 190"/>
    <path d="M 271 131 L 185 182"/>
    <path d="M 294 64 C 350 115 340 235 190 226 C 120 222 85 215 68 205"/>
  </g>
  <g stroke="#0f172a" stroke-width="1.8" fill="#ffffff">
    <circle cx="60" cy="55" r="16"/><circle cx="170" cy="55" r="16"/><circle cx="282" cy="55" r="16"/>
    <circle cx="60" cy="120" r="16"/><circle cx="170" cy="120" r="16"/><circle cx="282" cy="120" r="16"/>
    <circle cx="60" cy="190" r="16"/><circle cx="170" cy="190" r="16"/>
  </g>
  <g font-size="13" font-weight="800" fill="#0f172a" text-anchor="middle" dominant-baseline="central">
    <text x="60" y="55">A</text><text x="170" y="55">B</text><text x="282" y="55">C</text>
    <text x="60" y="120">D</text><text x="170" y="120">E</text><text x="282" y="120">F</text>
    <text x="60" y="190">G</text><text x="170" y="190">H</text>
  </g>
</svg>
</div>`;

window.DSA_MCQ_PART2 = [
  // ================= ET2100 2025.1 (30 câu đầy đủ) =================
  {
    id: '251-01',
    source: 'ET2100 2025.1',
    topic: 'heap',
    question: '[Heap Sort (max-heap; heapify đệ quy)] Cho dãy: 4 9 3 5 1 2 8 6 7. Sau bước xây dựng Max-Heap (build heap), mảng biểu diễn đống là:',
    options: ['1 7 8 6 10 2 3 4 5', '9 7 8 6 1 2 3 4 5', '9 8 6 7 1 2 3 4 5', '9 7 8 6 1 2 3 5 4'],
    answer: 1,
    explanation: 'Đánh số 1..9: [4, 9, 3, 5, 1, 2, 8, 6, 7]. Vun từ i = ⌊9/2⌋ = 4 về 1:\n• i=4 (5; con 6,7): đổi 5↔7 ⇒ 4 9 3 7 1 2 8 6 5\n• i=3 (3; con 2,8): đổi 3↔8 ⇒ 4 9 8 7 1 2 3 6 5\n• i=2 (9; con 7,1): giữ nguyên\n• i=1 (4; con 9,8): đổi 4↔9 ⇒ 9 4 8 7 1 2 3 6 5 → tiếp i=2 (4↔7) ⇒ 9 7 8 4 1 2 3 6 5 → tiếp i=4 (4↔6) ⇒ 9 7 8 6 1 2 3 4 5.'
  },
  {
    id: '251-02',
    source: 'ET2100 2025.1',
    topic: 'graphs',
    question: 'Cho đồ thị vô hướng lưu bởi ma trận trọng số dưới đây. Thứ tự các đỉnh lần lượt được chọn cố định trên đường đi ngắn nhất từ A tới các đỉnh còn lại bằng Dijkstra là:',
    visualHtml: '<table class="dsa-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr></thead><tbody><tr><th>A</th><td>-</td><td>5</td><td>-</td><td>1</td><td>-</td><td>-</td><td>-</td></tr><tr><th>B</th><td>5</td><td>-</td><td>1</td><td>-</td><td>4</td><td>-</td><td>-</td></tr><tr><th>C</th><td>-</td><td>1</td><td>-</td><td>-</td><td>-</td><td>2</td><td>-</td></tr><tr><th>D</th><td>1</td><td>-</td><td>-</td><td>-</td><td>1</td><td>-</td><td>2</td></tr><tr><th>E</th><td>-</td><td>4</td><td>-</td><td>1</td><td>-</td><td>2</td><td>2</td></tr><tr><th>F</th><td>-</td><td>-</td><td>2</td><td>-</td><td>2</td><td>-</td><td>-</td></tr><tr><th>G</th><td>-</td><td>-</td><td>-</td><td>2</td><td>2</td><td>-</td><td>-</td></tr></tbody></table>',
    options: [
      'A, D, E, F, G, B, C',
      'A, D, E, G, F, B, C',
      'A, D, G, E, F, C, B',
      'A, D, E, B, G, F, C'
    ],
    answer: 1,
    explanation: '• Chốt A (0): B=5, D=1\n• Chốt D (1): E=2, G=3\n• Chốt E (2): B=min(5,6)=5, F=4, G=min(3,4)=3\n• Chốt G (3): không đổi\n• Chốt F (4): C=6\n• Chốt B (5): C=min(6,6)=6\n• Chốt C (6).\n→ Thứ tự: A, D, E, G, F, B, C.'
  },
  {
    id: '251-03',
    source: 'ET2100 2025.1',
    topic: 'trees',
    question: 'Cho một cây cân bằng AVL có N nút. Độ phức tạp trung bình (và xấu nhất) khi thực hiện chèn 1 giá trị vào cây là:',
    options: ['O(N log N)', 'O(N²)', 'O(log N)', 'O(1)'],
    answer: 2,
    explanation: 'Cây AVL luôn tự cân bằng sau khi chèn/xóa bằng các phép xoay O(1), giữ chiều cao h = O(log N) nên mọi thao tác tìm/chèn/xóa đều là O(log N).'
  },
  {
    id: '251-04',
    source: 'ET2100 2025.1',
    topic: 'linear',
    question: 'Cho biết giá trị nhỏ nhất của sức chứa tối đa n của hàng đợi vòng q để chương trình C dưới đây in ra đúng 12345:',
    code: 'void Test(int n) {\n    // q la hang doi vong co suc chua toi da n phan tu\n    CircularQueue q; initQueue(&q, n);\n    int a[] = { 1, 2, 3, 0, 4, 5, 0, 0, 0, 0 };\n    for (int i = 0; i < 10; i++) {\n        if (a[i] > 0) {\n            if (!isFull(&q)) enQueue(&q, a[i]);\n        } else {\n            printf("%d", deQueue(&q));\n        }\n    }\n}',
    options: ['3', '5', '4', '6'],
    answer: 2,
    explanation: 'Theo dõi số phần tử đồng thời trong Queue:\n• Đọc 1, 2, 3 → q = [1, 2, 3] (3 phần tử)\n• Đọc 0 → deQueue() in 1 → q = [2, 3] (2 phần tử)\n• Đọc 4, 5 → q = [2, 3, 4, 5] (4 phần tử cùng lúc!)\n• Đọc 0, 0, 0, 0 → deQueue() in 2, 3, 4, 5.\n→ Số phần tử tối đa nằm đồng thời trong Queue là 4 ⇒ n nhỏ nhất = 4.'
  },
  {
    id: '251-05',
    source: 'ET2100 2025.1',
    topic: 'trees',
    question: 'Cho mảng int A[] = {12, 7, 9, 10, 21, 14, 2, 6, 8, 25, 1}. Xây dựng cây BST bằng cách lần lượt chèn các phần tử của mảng. Khi thực hiện tìm kiếm giá trị 8, thuật toán duyệt qua những nút nào trước khi gặp 8?',
    options: ['[12, 7, 9]', '[12, 7, 2]', '[12, 7, 9, 10, 11]', '[1, 6, 2, 7]'],
    answer: 0,
    explanation: 'Bắt đầu từ gốc 12:\n• 8 < 12 → đi trái sang 7\n• 8 > 7 → đi phải sang 9\n• 8 < 9 → đi trái gặp 8!\n→ Các nút đi qua trước khi gặp 8: [12, 7, 9].'
  },
  {
    id: '251-06',
    source: 'ET2100 2025.1',
    topic: 'sorting',
    question: '[Selection Sort] Cho dãy: 6 3 9 1 7 4 8 2 5. Sau 2 lần chọn min liên tiếp, dãy là:',
    options: ['2 9 1 6 7 4 8 3 5', '1 2 9 6 7 4 8 3 5', '1 2 9 7 6 4 8 3 5', '1 5 9 6 7 4 8 3 2'],
    answer: 1,
    explanation: '• Lần 1: Min đoạn [0..8] là 1 (idx 3), đổi với 6 (idx 0) ⇒ 1 3 9 6 7 4 8 2 5.\n• Lần 2: Min đoạn [1..8] là 2 (idx 7), đổi với 3 (idx 1) ⇒ 1 2 9 6 7 4 8 3 5.'
  },
  {
    id: '251-07',
    source: 'ET2100 2025.1',
    topic: 'recursion',
    question: 'Cho hàm đệ quy C sau. Hãy xác định giá trị f(5):',
    code: 'int f(int n) {\n    if (n <= 1) return 1;\n    if (n % 2 != 0) return f(n - 2) + 2;\n    return f(n - 3) + 3;\n}',
    options: ['5', '4', '6', '7'],
    answer: 0,
    explanation: '• f(5): 5 lẻ → f(3) + 2\n• f(3): 3 lẻ → f(1) + 2 = 1 + 2 = 3\n→ f(5) = 3 + 2 = 5.'
  },
  {
    id: '251-08',
    source: 'ET2100 2025.1',
    topic: 'graphs',
    question: 'Cho đồ thị vô hướng có trọng số dưới đây. Thứ tự các cặp đỉnh của cây khung nhỏ nhất được xây dựng bằng thuật toán Kruskal là:',
    visualHtml: SVG_GRAPH_251_Q8,
    options: [
      'BE, BC, AB, DE, DH, DG, EF',
      'BC, BE, AB, CE, DE, EH, EF, DG',
      'BC, BE, AB, DE, EH, DG, EF',
      'BC, BE, AB, DE, DH, EF, DG'
    ],
    answer: 3,
    explanation: 'Sắp cạnh tăng dần theo trọng số (cần 7 cạnh cho 8 đỉnh):\n• w=1: BC (1), BE (1) → Chọn cả 2\n• w=2: AB (2) → Chọn; CE (2) tạo chu trình B-C-E → BỎ\n• w=3: DE (3) → Chọn; DH (3) → Chọn; EH (3) tạo chu trình D-E-H → BỎ\n• w=4: AD, AE tạo chu trình → BỎ; EF (4) → Chọn\n• w=5: DG (5) → Chọn (đủ 7 cạnh!).\n→ Thứ tự đúng trọng số tăng dần: BC, BE, AB, DE, DH, EF, DG.'
  },
  {
    id: '251-09',
    source: 'ET2100 2025.1',
    topic: 'sorting',
    question: '[Quick Sort — phân đoạn với pivot = phần tử cuối] Cho dãy: 7 2 1 6 8 5 3 9 4. Sau lần phân đoạn đầu tiên, dãy là:',
    options: ['3 2 1 4 8 5 7 9 6', '3 1 2 4 8 5 7 6 9', '3 2 1 4 8 5 9 7 6', '2 1 4 8 3 5 7 9 6'],
    answer: 0,
    explanation: 'Chọn pivot = 4 (cuối dãy, idx 8), chạy hai con trỏ i từ 0 (tìm > 4) và j từ 7 (tìm < 4):\n• i dừng ở 7 (idx 0), j dừng ở 3 (idx 6) → đổi 7 ↔ 3 ⇒ 3 2 1 6 8 5 7 9 4.\n• Tiếp: i dừng ở 6 (idx 3), j dừng ở 1 (idx 2). Vì i > j → đổi chỗ a[i]=6 với pivot=4:\n⇒ 3 2 1 4 8 5 7 9 6.'
  },
  {
    id: '251-10',
    source: 'ET2100 2025.1',
    topic: 'graphs',
    question: 'Cho đồ thị có hướng dưới đây. Thứ tự các nút khi duyệt theo chiều rộng (BFS), bắt đầu từ nút A, ưu tiên thứ tự bảng chữ cái là:',
    visualHtml: SVG_GRAPH_251_Q10,
    options: [
      'A, B, C, F, G, H, D, E',
      'A, B, C, E, D, G, F, H',
      'A, B, C, E, F, G, D, H',
      'A, B, C, E, F, H, G, D'
    ],
    answer: 2,
    explanation: 'Các cung ra: A→{B,C,E}; B→{F}; C→{G} (cung vòng ngoài); E→{D}; D→{G}; F→{H}; G→{H}.\n• Lấy A → Queue: [B, C, E]\n• Lấy B → thêm F: [C, E, F]\n• Lấy C → thêm G: [E, F, G]\n• Lấy E → thêm D: [F, G, D]\n• Lấy F → thêm H: [G, D, H]\n• Lấy G, D, H.\n→ BFS: A, B, C, E, F, G, D, H.'
  },
  {
    id: '251-11',
    source: 'ET2100 2025.1',
    topic: 'trees',
    question: 'Đưa lần lượt các phần tử của mảng A vào cây cân bằng AVL:\nint A[] = { 10, 8, 6, 9, 18, 20, 16, 23 };\nThứ tự các nút được thăm khi duyệt theo thứ tự sau (postOrder) là:',
    options: [
      '10, 8, 6, 9, 18, 16, 20, 23',
      '6, 9, 8, 18, 16, 23, 20, 10',
      '6, 8, 9, 10, 16, 18, 20, 23',
      '6, 9, 8, 16, 23, 20, 18, 10'
    ],
    answer: 3,
    explanation: '• Chèn 10, 8, 6 → lệch LL tại 10 → xoay phải ⇒ 8[L:6, R:10].\n• Chèn 9 (L của 10), 18 (R của 10): cân bằng.\n• Chèn 20 (R của 18) → 8 mất cân bằng RR (BF = 1 - 3 = -2) → xoay trái tại 8 ⇒ gốc 10, L:8[6,9], R:18[R:20].\n• Chèn 16 (L của 18), 23 (R của 20): vẫn cân bằng!\n• PostOrder (LRN): Left(8) = 6, 9, 8; Right(18) = 16, 23, 20, 18; Root = 10 ⇒ 6, 9, 8, 16, 23, 20, 18, 10.'
  },
  {
    id: '251-12',
    source: 'ET2100 2025.1',
    topic: 'searching',
    question: 'Cho dãy đã sắp xếp A = [3, 6, 9, 12, 15, 18, 21, 24, 27]. Tìm giá trị 9. Thuật toán nào dừng sớm hơn (ít phép so sánh hơn)?',
    options: [
      'Linear Search và Binary Search như nhau',
      'Binary Search',
      'Không xác định',
      'Linear Search'
    ],
    answer: 0,
    explanation: 'Bẫy cực hay!\n• Linear Search: so sánh 3 (1), 6 (2), 9 (3) → 3 bước.\n• Binary Search (idx 0..8): mid=4 (15) (1) → r=3; mid=1 (6) (2) → l=2; mid=2 (9) (3) → 3 bước!\n→ Cả hai cùng mất đúng 3 phép so sánh.'
  },
  {
    id: '251-13',
    source: 'ET2100 2025.1',
    topic: 'recursion',
    question: 'Hàm đệ quy C s(a, n) dưới đây trả về giá trị gì?',
    code: 'int s(int a[], int n) {\n    if (n == 0) return 0;\n    if (a[n - 1] < 0) return s(a, n - 1);\n    return 1 + s(a, n - 1);\n}',
    options: [
      'Tổng các phần tử không âm',
      'Số lượng phần tử không âm trong a[0..n-1]',
      'Số lượng phần tử âm trong a[0..n-1]',
      'Chỉ số phần tử không âm cuối cùng'
    ],
    answer: 1,
    explanation: 'Nếu a[n-1] < 0 thì bỏ qua (không cộng), ngược lại (tức a[n-1] >= 0 — không âm) thì cộng 1 → đếm số lượng phần tử không âm trong mảng a[0..n-1].'
  },
  {
    id: '251-14',
    source: 'ET2100 2025.1',
    topic: 'storage',
    question: 'DSLK đơn đang có trạng thái: 1 → 2 → 3 → 4 → 5 (Head trỏ vào Node 1, Tail trỏ vào Node 5). Kết quả in ra khi chạy đoạn code C sau là gì?',
    code: 'Tail->next = Head->next->next;\nfor (int i = 1; i <= 10; i++) {\n    printf("%d ", Head->value);\n    Head = Head->next;\n}',
    options: ['1 2 3 4 5 3 4 5 3 4', '1 2 3 4 5', 'Lỗi NULL', '1 2 3 4 5 1 2 3 4 5'],
    answer: 0,
    explanation: 'Head->next->next chính là Node(3). Lệnh Tail->next = Head->next->next nối 5 quay về 3, tạo chu trình 3 → 4 → 5 → 3 → ...\nIn 10 lần liên tiếp: 1, 2, 3, 4, 5, 3, 4, 5, 3, 4.'
  },
  {
    id: '251-15',
    source: 'ET2100 2025.1',
    topic: 'sorting',
    question: '[Bubble Sort — đẩy nhỏ về đầu; quét từ phải → trái] Cho dãy: 7 4 9 1 6 3 8 2 5. Sau 2 vòng lặp ngoài, dãy là:',
    options: ['1 6 7 4 9 3 2 5 8', '1 7 4 2 9 3 6 5 8', '1 7 2 4 9 3 6 5 8', '1 2 7 4 9 3 6 5 8'],
    answer: 3,
    explanation: '• Vòng 1 (phải→trái): 2 nổi lên trước 8, 3, 6; sau đó gặp 1 thì 1 nổi lên trước 9, 4, 7 ⇒ 1 7 4 9 2 6 3 8 5.\n• Vòng 2 (phải→trái tới idx 1): 5 đổi 8; 3 đổi 6; 2 nổi lên trước 9, 4, 7 ⇒ 1 2 7 4 9 3 6 5 8.'
  },
  {
    id: '251-16',
    source: 'ET2100 2025.1',
    topic: 'recursion',
    question: 'Trong thiết kế thuật toán đệ quy, “trường hợp cơ sở” (base case) có vai trò:',
    options: [
      'Là bước để giảm độ phức tạp từ O(n) về O(1)',
      'Chỉ cần khi n là số chẵn',
      'Bảo đảm tiến trình dừng, tránh gọi vô hạn',
      'Luôn làm cho thuật toán nhanh hơn dạng lặp'
    ],
    answer: 2,
    explanation: 'Nếu không có điều kiện dừng (base case), hàm sẽ tự gọi vô hạn cho tới khi tràn ngăn xếp hệ thống (Stack Overflow).'
  },
  {
    id: '251-17',
    source: 'ET2100 2025.1',
    topic: 'storage',
    question: 'Đâu là phát biểu đúng nhất về khái niệm mảng (lưu trữ tuần tự)?',
    options: [
      'Độ phức tạp khi truy cập phần tử theo chỉ số bất kỳ là O(1)',
      'Các phần tử có thể nằm rải rác, không liên tiếp trong bộ nhớ',
      'Độ phức tạp khi thêm phần tử vào đầu mảng luôn là O(1)',
      'Mảng tĩnh trong C luôn tự động co giãn kích thước'
    ],
    answer: 0,
    explanation: 'Nhờ lưu liên tiếp trong bộ nhớ, địa chỉ a[i] tính trực tiếp bằng Base + i * sizeof(T) trong O(1).'
  },
  {
    id: '251-18',
    source: 'ET2100 2025.1',
    topic: 'graphs',
    question: 'Cho đồ thị có hướng dưới đây. Thứ tự các nút khi duyệt theo chiều sâu (DFS), bắt đầu từ nút A, ưu tiên thứ tự bảng chữ cái là:',
    visualHtml: SVG_GRAPH_251_Q10,
    options: [
      'A, B, C, E, F, G, D, H',
      'A, B, E, C, G, F, H, D',
      'A, B, C, E, D, G, F, H',
      'A, B, F, H, C, G, E, D'
    ],
    answer: 3,
    explanation: 'Đi sâu ưu tiên chữ cái từ A:\n• A → B → F → H (H không có cung ra, quay lui về F, B, A)\n• Từ A sang C → G (G→H nhưng H đã thăm, quay lui về C, A)\n• Từ A sang E → D (D→G nhưng G đã thăm, kết thúc).\n→ DFS: A, B, F, H, C, G, E, D.'
  },
  {
    id: '251-19',
    source: 'ET2100 2025.1',
    topic: 'searching',
    question: 'Cho dãy A = [5, 12, 7, 18, 3, 25, 9, 14, 20]. Thực hiện tìm kiếm tuần tự để tìm giá trị 25. Số phép so sánh là:',
    options: ['7', '6', '5', '9'],
    answer: 1,
    explanation: 'So sánh lần lượt: 5 (1), 12 (2), 7 (3), 18 (4), 3 (5), 25 (6 — tìm thấy!). Tổng cộng 6 phép so sánh.'
  },
  {
    id: '251-20',
    source: 'ET2100 2025.1',
    topic: 'complexity',
    question: 'Hàm C f(a, n) dưới đây thực hiện nhiệm vụ nào?',
    code: 'int f(int a[], int n) {\n    for (int i = 1; i < n; i++)\n        if (a[i] < a[i - 1]) return 0;\n    return 1;\n}',
    options: [
      'Sắp xếp mảng tăng dần',
      'Kiểm tra mảng được sắp xếp không giảm (non-decreasing)',
      'Kiểm tra có phần tử trùng nhau',
      'Kiểm tra mảng là hoán vị của 1..n'
    ],
    answer: 1,
    explanation: 'Nếu tồn tại phần tử đứng sau nhỏ hơn hẳn phần tử đứng trước (a[i] < a[i-1]) thì trả về 0 (sai); ngược lại mọi cặp đều thỏa a[i] >= a[i-1] (không giảm) thì trả về 1.'
  },
  {
    id: '251-21',
    source: 'ET2100 2025.1',
    topic: 'linear',
    question: 'Để thực hiện cơ chế Back–Forward (Quay lại / Tiến tới) trong trình duyệt Web thì cấu trúc dữ liệu nào là phù hợp nhất?',
    options: ['Đồ thị', 'Stack (Ngăn xếp)', 'Cây', 'Queue (Hàng đợi)'],
    answer: 1,
    explanation: 'Trang vừa truy cập gần nhất phải được quay lại đầu tiên (LIFO) → dùng 2 Stack (Back Stack và Forward Stack).'
  },
  {
    id: '251-22',
    source: 'ET2100 2025.1',
    topic: 'sorting',
    question: 'Cho một danh sách các phần tử gần như đã được sắp xếp (chỉ sai 1 hoặc 2 vị trí). Thuật toán sắp xếp nào cho kết quả nhanh nhất?',
    options: ['Merge Sort', 'Quick Sort (chốt đầu)', 'Heap Sort', 'Insertion Sort'],
    answer: 3,
    explanation: 'Insertion Sort có độ phức tạp O(n) trên mảng đã hoặc gần như đã sắp xếp (vòng while bên trong hầu như không phải dịch chuyển!). Ngược lại QuickSort chọn chốt đầu sẽ rơi vào O(n²).'
  },
  {
    id: '251-23',
    source: 'ET2100 2025.1',
    topic: 'sorting',
    question: '[Insertion Sort] Cho dãy: 8 5 3 9 1 6 4 7 2. Sau khi chèn xong phần tử thứ 2 (chỉ số i = 1), dãy là:',
    options: ['5 8 3 9 1 6 4 7 2', '5 2 3 9 1 6 4 7 8', '8 5 3 9 1 6 4 7 2', '5 8 3 1 6 9 4 7 2'],
    answer: 0,
    explanation: 'Ở bước i = 1, key = 5 được chèn trước 8 ⇒ 5 8 3 9 1 6 4 7 2.'
  },
  {
    id: '251-24',
    source: 'ET2100 2025.1',
    topic: 'complexity',
    question: 'Xét thuật toán tìm phần tử lớn nhất dưới đây. Phát biểu bất biến vòng lặp đúng nhất tại thời điểm BẮT ĐẦU vòng lặp với chỉ số i là:',
    code: 'int mx = a[0];\nfor (int i = 1; i < n; i++)\n    if (a[i] > mx) mx = a[i];',
    options: [
      'mx là lớn nhất của đoạn a[0..i-1]',
      'mx là lớn nhất của đoạn a[i..n-1]',
      'mx luôn bằng a[i-1]',
      'mx là lớn nhất của toàn bộ a[0..n-1]'
    ],
    answer: 0,
    explanation: 'Trước khi xét a[i], vòng lặp đã kiểm tra xong các phần tử từ a[0] đến a[i-1], do đó mx giữ giá trị lớn nhất của đoạn a[0..i-1].'
  },
  {
    id: '251-25',
    source: 'ET2100 2025.1',
    topic: 'linear',
    question: 'Cho biểu thức: x/3 + (4+y)*2 - z/5 + 4. Sau khi dựng cây biểu thức và duyệt theo thứ tự sau (Post-order), ta được biểu thức hậu tố nào?',
    options: [
      '3 x / 4 y + 2 * + 5 z / 4 + -',
      '3 x / 4 y + 2 * + 5 z / - 4 -',
      'x 3 / 4 y + 2 * + z 5 / - 4 +',
      'x 3 / 4 y + 2 * + z 5 / 4 + -'
    ],
    answer: 2,
    explanation: 'Các phép + và - cùng độ ưu tiên kết hợp từ trái sang phải:\n• x/3 → x 3 /\n• (4+y)*2 → 4 y + 2 *\n• Cộng 2 cụm đầu → x 3 / 4 y + 2 * +\n• Trừ z/5 → x 3 / 4 y + 2 * + z 5 / -\n• Cộng 4 → x 3 / 4 y + 2 * + z 5 / - 4 +.'
  },
  {
    id: '251-26',
    source: 'ET2100 2025.1',
    topic: 'searching',
    question: 'Cho dãy A = [6, 9, 13, 17, 21, 25, 29, 34, 40] (chỉ số từ 0). Ở bước thứ hai của giải thuật tìm kiếm nhị phân để tìm giá trị 25, chỉ số mid bằng:',
    options: ['4', '7', '6', '5'],
    answer: 2,
    explanation: '• Bước 1: l = 0, r = 8 → mid = (0 + 8)/2 = 4. A[4] = 21 < 25 → l = 5.\n• Bước 2: l = 5, r = 8 → mid = (5 + 8)/2 = 6 (A[6] = 29).\n→ Ở bước 2, chỉ số mid = 6.'
  },
  {
    id: '251-27',
    source: 'ET2100 2025.1',
    topic: 'linear',
    question: 'Hàm Print dưới đây (dùng Stack số nguyên) in ra kết quả nào nếu gọi Print(20260128)?',
    code: 'void Print(int x) {\n    Stack s; initStack(&s);\n    do {\n        push(&s, x % 100);\n        x /= 100;\n    } while (x > 9999);\n    while (!isEmpty(&s)) printf("%d/", pop(&s));\n    printf("%d", x);\n}',
    options: ['28/1/2026', '1/28/2026', 'Lỗi tràn stack', '2026/1/28'],
    answer: 1,
    explanation: '• Lần 1: push(28), x = 202601 (> 9999 → lặp tiếp).\n• Lần 2: push(1), x = 2026 (<= 9999 → dừng vòng do-while).\n• Stack hiện có [28, 1] (1 ở đỉnh).\n• Pop & in: "1/", tiếp "28/", cuối cùng in x = 2026 ⇒ 1/28/2026.'
  },
  {
    id: '251-28',
    source: 'ET2100 2025.1',
    topic: 'complexity',
    question: 'Độ phức tạp thời gian của đoạn mã C dưới đây là:',
    code: 'int i, j;\nfor (i = 1; i <= n; i++) {\n    j = i;\n    while (j > 1) j = j / 2;\n}',
    options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'],
    answer: 1,
    explanation: 'Với mỗi i từ 1 đến n, vòng while chia đôi j tốn ⌊log₂(i)⌋ bước. Tổng số bước = Σ log₂(i) = log₂(n!) = Θ(n log n).'
  },
  {
    id: '251-29',
    source: 'ET2100 2025.1',
    topic: 'recursion',
    question: 'Cho quan hệ truy hồi T(n) = 2T(n - 1) + 1 (với T(1) = 1). Độ phức tạp thời gian của thuật toán tương ứng là:',
    options: ['O(2ⁿ)', 'O(n²)', 'O(n)', 'O(n log n)'],
    answer: 0,
    explanation: 'Khai triển truy hồi (bài toán Tháp Hà Nội): T(n) = 2ⁿ - 1 ⇒ O(2ⁿ).'
  },
  {
    id: '251-30',
    source: 'ET2100 2025.1',
    topic: 'graphs',
    question: 'Cho biết kết quả in ra màn hình khi chạy đoạn chương trình C duyệt đồ thị sau:',
    code: '#include <stdio.h>\nint adj[5][5] = {\n    {0,1,0,0,0},\n    {0,0,1,0,0},\n    {0,0,0,1,0},\n    {1,0,0,0,0},\n    {0,0,1,0,0}\n};\nint visited[5] = {0}, count = 0;\nvoid f(int u) {\n    visited[u] = 1; count++;\n    for (int v = 0; v < 5; v++)\n        if (adj[u][v] && !visited[v]) f(v);\n}\nint main() { f(0); printf("%d", count); return 0; }',
    options: ['4', '5', '3', '6'],
    answer: 0,
    explanation: 'Các cung có hướng: 0→1, 1→2, 2→3, 3→0 và 4→2. Xuất phát từ đỉnh 0 chỉ đi tới được các đỉnh {0, 1, 2, 3} (không có đường đi tới đỉnh 4) ⇒ count = 4.'
  },

  // ================= ET2100 2024.2 (Các câu trọng tâm & đã kiểm chứng 100%) =================
  {
    id: '242-01',
    source: 'ET2100 2024.2',
    topic: 'graphs',
    question: 'Khi biểu diễn một đồ thị thưa (số cạnh nhỏ hơn nhiều lần so với bình phương số đỉnh), giữa ma trận đỉnh kề và danh sách đỉnh kề, biểu diễn nào hiệu quả hơn về không gian lưu trữ?',
    options: ['Hiệu quả tương đương', 'Ma trận đỉnh kề', 'Danh sách đỉnh kề', 'Tùy thuộc vào chỉ số đỉnh'],
    answer: 2,
    explanation: 'Danh sách kề tốn O(V + E), còn ma trận kề luôn tốn O(V²). Khi E ≪ V² (đồ thị thưa), danh sách kề tiết kiệm bộ nhớ hơn rất nhiều.'
  },
  {
    id: '242-02',
    source: 'ET2100 2024.2',
    topic: 'trees',
    question: 'Đưa lần lượt các phần tử của mảng A = { 19, 30, 35, 15, 25, 17 } vào cây cân bằng AVL. Thứ tự các nút khi duyệt theo thứ tự sau (postOrder) là:',
    options: [
      '15, 17, 25, 30, 35, 19',
      '19, 15, 17, 30, 25, 35',
      '17, 15, 25, 35, 30, 19',
      '15, 17, 19, 25, 30, 35'
    ],
    answer: 2,
    explanation: '• Chèn 19, 30, 35 → lệch RR tại 19 → xoay trái ⇒ 30[L:19, R:35].\n• Chèn 15 (L của 19), 25 (R của 19): cân bằng.\n• Chèn 17 (R của 15): 15 có h=2, 19 có BF=+1, 30 có BF = 3 - 1 = +2 (dạng LL!) → xoay phải tại 30!\n  Cây cuối: gốc 19; Left = 15[R:17]; Right = 30[L:25, R:35].\n• PostOrder (LRN): (17, 15), (25, 35, 30), 19 ⇒ 17, 15, 25, 35, 30, 19.'
  },
  {
    id: '242-03',
    source: 'ET2100 2024.2',
    topic: 'graphs',
    question: 'Cho biết kết quả in ra màn hình khi chạy đoạn code C sau:',
    code: '#include <stdio.h>\n#define MAX 7\nint nodeValue[MAX] = { 1, 2, 3, 4, 5, 6, 7 };\nint adj[MAX][MAX] = {\n    {0, 1, 1, 0, 0, 0, 0},\n    {0, 0, 0, 1, 1, 0, 0},\n    {0, 0, 0, 0, 0, 1, 0},\n    {0, 0, 0, 0, 0, 0, 0},\n    {0, 0, 0, 0, 0, 1, 0},\n    {0, 0, 0, 0, 0, 0, 0},\n    {0, 0, 0, 0, 0, 0, 0}\n};\nint visited[MAX] = {0}, count = 0, sum = 0;\nvoid func(int v) {\n    visited[v] = 1; sum += nodeValue[v]; count++;\n    for (int i = 0; i < MAX; i++)\n        if (adj[v][i] && !visited[i]) func(i);\n}\nint main() { func(0); printf("%.1f", (float)sum / count); return 0; }',
    options: ['3.5', '4.0', '5.0', '4.5'],
    answer: 0,
    explanation: 'DFS từ đỉnh 0 đi tới các đỉnh: 0 (val 1), 1 (val 2), 3 (val 4), 4 (val 5), 5 (val 6), 2 (val 3). Đỉnh 6 (val 7) bị cô lập.\n→ sum = 1+2+3+4+5+6 = 21, count = 6 ⇒ 21 / 6 = 3.5.'
  },
  {
    id: '242-05',
    source: 'ET2100 2024.2',
    topic: 'sorting',
    question: 'Cho dãy số A = 33, 22, 44, 66, 11, 55, 88, 77. Áp dụng sắp xếp Chọn (Selection Sort), sau khi đưa được 33 về đúng vị trí của nó (kết thúc bước 3), dãy số sẽ là:',
    options: [
      '11, 22, 33, 66, 44, 55, 88, 77',
      '22, 44, 33, 55, 11, 66, 88, 77',
      '11, 22, 33, 55, 66, 44, 88, 77',
      '11, 22, 33, 44, 66, 55, 88, 77'
    ],
    answer: 0,
    explanation: '• Bước 1: min=11 (idx 4), đổi với 33 (idx 0) ⇒ 11, 22, 44, 66, 33, 55, 88, 77.\n• Bước 2: min[1..7]=22 (đúng chỗ).\n• Bước 3: min[2..7]=33 (idx 4), đổi với 44 (idx 2) ⇒ 11, 22, 33, 66, 44, 55, 88, 77.'
  },
  {
    id: '242-07',
    source: 'ET2100 2024.2',
    topic: 'linear',
    question: 'Cấu trúc dữ liệu nào thường được sử dụng để lưu trữ và điều phối các bệnh nhân cấp cứu (theo mức độ nguy kịch)?',
    options: ['Danh sách liên kết 2 chiều', 'Danh sách liên kết 1 chiều', 'Hàng đợi có ưu tiên (Priority Queue)', 'Stack'],
    answer: 2,
    explanation: 'Bệnh nhân nặng hơn phải được khám trước bất kể đến sau → Hàng đợi ưu tiên (Priority Queue).'
  },
  {
    id: '242-08',
    source: 'ET2100 2024.2',
    topic: 'linear',
    question: 'Cho biểu thức toán học: 2*x + 3*y - 5/z - 4. Sau khi dựng cây biểu thức và duyệt theo thứ tự sau, ta được biểu thức hậu tố nào?',
    options: [
      'x 2 * y 3 * + z 5 / - 4 -',
      '2 x * 3 y * + 5 z / - 4 -',
      '2 x * + 3 y * - 5 z / 4 -',
      '2 * x + 3 * y - 5 / z - 4'
    ],
    answer: 1,
    explanation: '• 2*x + 3*y → 2 x * 3 y * +\n• Trừ 5/z → 2 x * 3 y * + 5 z / -\n• Trừ 4 → 2 x * 3 y * + 5 z / - 4 -.'
  },
  {
    id: '242-11',
    source: 'ET2100 2024.2',
    topic: 'searching',
    question: 'Cho dãy khóa A = [7, 12, 18, 23, 29, 34, 40, 46, 53]. Hỏi phải so sánh với bao nhiêu phần tử thì tìm thấy 18 bằng tìm kiếm nhị phân?',
    options: ['1', '2', '4', '3'],
    answer: 3,
    explanation: '• l=0, r=8 → mid=4 (29 > 18) → r=3 (1)\n• l=0, r=3 → mid=1 (12 < 18) → l=2 (2)\n• l=2, r=3 → mid=2 (18 == 18) → Tìm thấy! (3 phép so sánh).'
  },
  {
    id: '242-12',
    source: 'ET2100 2024.2',
    topic: 'heap',
    question: 'Cho dãy số A = 44, 55, 33, 22, 11, 66, 88, 77. Áp dụng giải thuật vun đống ban đầu (Max-Heap) cho dãy này sẽ thu được dãy:',
    options: [
      '88, 77, 66, 55, 11, 44, 33, 22',
      '88, 77, 66, 55, 44, 33, 22, 11',
      '88, 66, 77, 55, 11, 44, 33, 22',
      '88, 77, 66, 55, 44, 11, 33, 22'
    ],
    answer: 0,
    explanation: '1-indexed (n=8), vun từ i = 4 về 1:\n• i=4 (22↔77): 44, 55, 33, 77, 11, 66, 88, 22\n• i=3 (33↔88): 44, 55, 88, 77, 11, 66, 33, 22\n• i=2 (55↔77): 44, 77, 88, 55, 11, 66, 33, 22\n• i=1 (44↔88 rồi 44↔66 ở i=3): 88, 77, 66, 55, 11, 44, 33, 22.'
  },
  {
    id: '242-14',
    source: 'ET2100 2024.2',
    topic: 'trees',
    question: 'Trong trường hợp trung bình, độ phức tạp tính toán của thao tác chèn một phần tử vào cây nhị phân tìm kiếm (BST) có n phần tử là bao nhiêu?',
    options: ['O(n)', 'O(n²)', 'O(1)', 'O(log n)'],
    answer: 3,
    explanation: 'Chú ý phân biệt: trường hợp TRUNG BÌNH của BST là O(log n); chỉ trường hợp XẤU NHẤT (cây suy biến lệch hẳn 1 bên) mới là O(n).'
  },
  {
    id: '242-17',
    source: 'ET2100 2024.2',
    topic: 'storage',
    question: 'Cho mảng V = { 3, 2, 9, 1, 8, 5, 7, 4, 6 }. Duyệt từng phần tử của V: nếu lẻ thì chèn vào CUỐI danh sách liên kết, nếu chẵn thì chèn vào ĐẦU danh sách liên kết. Kết quả duyệt từ đầu đến cuối danh sách là:',
    options: ['751932846', '648239157', '6482', '75193'],
    answer: 1,
    explanation: '• Số chẵn chèn ĐẦU lần lượt 2, 8, 4, 6 → phần đầu danh sách bị đảo ngược thành: 6, 4, 8, 2.\n• Số lẻ chèn CUỐI lần lượt 3, 9, 1, 5, 7 → phần cuối giữ đúng thứ tự: 3, 9, 1, 5, 7.\n→ Kết quả ghép lại: 648239157.'
  },
  {
    id: '242-18',
    source: 'ET2100 2024.2',
    topic: 'storage',
    question: 'Cho mảng char c[] = {9, 8, 7, 6, 5, 4, 3, 2}. Biết địa chỉ của c[6] = 0x7FAB. Địa chỉ của c[3] bằng bao nhiêu?',
    options: ['0x7FA7', '0x7FAA', '0x7FA8', '0x7FA5'],
    answer: 2,
    explanation: 'sizeof(char) = 1 byte. Trong hệ 16: B = 11 ⇒ 11 - 3 = 8 ⇒ &c[3] = 0x7FAB - 3 = 0x7FA8.'
  },
  {
    id: '242-21',
    source: 'ET2100 2024.2',
    topic: 'recursion',
    question: 'Hãy xác định giá trị func(9) của hàm C sau:',
    code: 'int func(int n) {\n    if (n <= 1) return 1;\n    if (n % 2 == 0) return func(n / 2) + 1;\n    return func(n / 2) + func(n / 3);\n}',
    options: ['5', '4', '6', '3'],
    answer: 0,
    explanation: '• func(9) (lẻ) = func(4) + func(3)\n• func(4) (chẵn) = func(2) + 1 = (func(1) + 1) + 1 = 3\n• func(3) (lẻ) = func(1) + func(1) = 2\n→ func(9) = 3 + 2 = 5.'
  },
  {
    id: '242-23',
    source: 'ET2100 2024.2',
    topic: 'graphs',
    question: 'Cho đồ thị vô hướng lưu bởi ma trận trọng số dưới đây. Thứ tự các đỉnh lần lượt được chọn cố định theo Dijkstra từ đỉnh A là:',
    visualHtml: '<table class="dsa-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody><tr><th>A</th><td>-</td><td>2</td><td>-</td><td>1</td><td>-</td><td>-</td></tr><tr><th>B</th><td>2</td><td>-</td><td>4</td><td>2</td><td>3</td><td>-</td></tr><tr><th>C</th><td>-</td><td>4</td><td>-</td><td>-</td><td>-</td><td>1</td></tr><tr><th>D</th><td>1</td><td>2</td><td>-</td><td>-</td><td>5</td><td>-</td></tr><tr><th>E</th><td>-</td><td>3</td><td>-</td><td>5</td><td>-</td><td>2</td></tr><tr><th>F</th><td>-</td><td>-</td><td>1</td><td>-</td><td>2</td><td>-</td></tr></tbody></table>',
    options: [
      'A, D, B, C, F, E',
      'A, B, D, C, E, F',
      'A, D, B, C, E, F',
      'A, D, B, E, C, F'
    ],
    answer: 3,
    explanation: '• Chốt A (0): B=2, D=1\n• Chốt D (1): B=min(2,3)=2, E=6\n• Chốt B (2): C=6, E=min(6,5)=5\n• Chốt E (5): F=7 (còn C=6, F=7)\n• Chốt C (6): F=min(7,7)=7\n• Chốt F (7).\n→ Thứ tự: A, D, B, E, C, F.'
  },
  {
    id: '242-25',
    source: 'ET2100 2024.2',
    topic: 'sorting',
    question: 'Cho dãy số A = 44, 55, 33, 22, 11, 66, 88, 77. Áp dụng thao tác phân đoạn (Partition — chốt đầu) lần đầu tiên cho dãy này sẽ thu được dãy:',
    options: [
      '22, 11, 33, 44, 55, 88, 66, 77',
      '11, 22, 33, 44, 55, 66, 88, 77',
      '22, 11, 33, 44, 55, 66, 88, 77',
      '11, 22, 33, 44, 55, 66, 77, 88'
    ],
    answer: 2,
    explanation: 'Chốt đầu pivot = 44:\n• i tìm > 44 → 55 (idx 1); j tìm <= 44 → 11 (idx 4) → đổi 55 ↔ 11 ⇒ 44, 11, 33, 22, 55, 66, 88, 77.\n• Tiếp: i dừng ở 55 (idx 4), j dừng ở 22 (idx 3). Vì i > j → đổi chốt 44 với 22:\n⇒ 22, 11, 33, 44, 55, 66, 88, 77 (nhìn kỹ vị trí 66, 88, 77 không hề bị chạm tới!).'
  },
  {
    id: '242-26',
    source: 'ET2100 2024.2',
    topic: 'graphs',
    question: 'Cho đồ thị vô hướng lưu bởi ma trận trọng số dưới đây. Thứ tự các cạnh của cây khung nhỏ nhất xây dựng bằng thuật toán Kruskal là:',
    visualHtml: '<table class="dsa-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody><tr><th>A</th><td>-</td><td>2</td><td>-</td><td>3</td><td>-</td><td>-</td></tr><tr><th>B</th><td>2</td><td>-</td><td>4</td><td>-</td><td>6</td><td>-</td></tr><tr><th>C</th><td>-</td><td>4</td><td>-</td><td>5</td><td>-</td><td>1</td></tr><tr><th>D</th><td>3</td><td>-</td><td>5</td><td>-</td><td>7</td><td>-</td></tr><tr><th>E</th><td>-</td><td>6</td><td>-</td><td>7</td><td>-</td><td>8</td></tr><tr><th>F</th><td>-</td><td>-</td><td>1</td><td>-</td><td>8</td><td>-</td></tr></tbody></table>',
    options: [
      'FC, AB, AD, BC, CD',
      'FC, AB, AD, CB, BE',
      'FC, AD, BC, BE, EF',
      'AB, BC, AD, FC, EF'
    ],
    answer: 1,
    explanation: 'Sắp cạnh tăng dần: FC (1), AB (2), AD (3), BC/CB (4) — chọn cả 4. Tiếp theo CD (5) tạo chu trình A-B-C-D → BỎ. Tiếp theo BE (6) → CHỌN (đủ 5 cạnh!).\n→ Thứ tự: FC, AB, AD, CB, BE.'
  },
  {
    id: '242-29',
    source: 'ET2100 2024.2',
    topic: 'recursion',
    question: 'Hãy tính TỔNG SỐ LẦN gọi hàm count khi gọi count(4):',
    code: 'int count(int n) {\n    if (n <= 1) return 1;\n    return count(n - 1) + count(n - 1);\n}',
    options: ['15', '8', '16', '7'],
    answer: 0,
    explanation: 'Cẩn thận bẫy đếm tổng số lần gọi (tính cả lời gọi gốc count(4)):\n• Mức 1: 1 lần (n=4)\n• Mức 2: 2 lần (n=3)\n• Mức 3: 4 lần (n=2)\n• Mức 4: 8 lần (n=1)\n→ Tổng = 1 + 2 + 4 + 8 = 2⁴ - 1 = 15 lần!'
  },
  {
    id: '242-30',
    source: 'ET2100 2024.2',
    topic: 'linear',
    question: 'Cho biết kết quả in ra màn hình khi thực hiện đoạn chương trình C sử dụng Stack số nguyên sau:',
    code: 'char txt[] = "(1+2)*(6-4)";\n// Stack s luu chi so cua dau ngoac mo\nfor (int i = 0; txt[i] != \'\\0\'; i++) {\n    if (txt[i] == \'(\') push(&s, i);\n    else if (txt[i] == \')\') {\n        if (isEmpty(&s)) { printf("error"); break; }\n        printf("%d%d", peek(&s), i);\n        pop(&s);\n    }\n}\nif (!isEmpty(&s)) printf("error");',
    options: ['06410', '15010', '04610', '04error'],
    answer: 2,
    explanation: 'Chỉ số các ký tự: 0:"(", 1:"1", 2:"+", 3:"2", 4:")", 5:"*", 6:"(", 7:"6", 8:"-", 9:"4", 10:")".\n• i=0 gặp "(" → push(0)\n• i=4 gặp ")" → in 0 và 4 ("04"), pop(0)\n• i=6 gặp "(" → push(6)\n• i=10 gặp ")" → in 6 và 10 ("610"), pop(6)\n→ Kết quả: 04610.'
  },

  // ================= Câu trọng tâm từ Đề cương & Đề 2015/2016 =================
  {
    id: 'core-01',
    source: 'Đề cương & Trọng tâm',
    topic: 'searching',
    question: 'Cho tập khóa K = {30, 20, 11, 9, 3, 60} và hàm băm H(k) = k mod 4. Những khóa nào xảy ra đụng độ (collision) khi lần lượt chèn vào bảng băm?',
    options: [
      'Khóa 3 (tại ô 3) và khóa 60 (tại ô 0)',
      'Khóa 20 (tại ô 0) và khóa 9 (tại ô 1)',
      'Chỉ có khóa 60 đụng độ tại ô 0',
      'Không có khóa nào đụng độ'
    ],
    answer: 0,
    explanation: 'Tính lần lượt k mod 4:\n• 30 → 2 | 20 → 0 | 11 → 3 | 9 → 1\n• 3 → 3 (ĐỤNG ĐỘ với 11 tại ô 3!)\n• 60 → 0 (ĐỤNG ĐỘ với 20 tại ô 0!).'
  },
  {
    id: 'core-02',
    source: 'Đề cương & Trọng tâm',
    topic: 'graphs',
    question: 'Cho ma trận kề A của đồ thị có hướng G. Để kiểm tra xem có đường đi từ đỉnh i đến đỉnh j với ĐỘ DÀI ĐÚNG BẰNG d hay không, ta dựa vào ma trận nào?',
    options: [
      'Ma trận đường đi P xây dựng bằng Warshall',
      'Ma trận lũy thừa Aᵈ (kiểm tra Aᵈ[i][j] > 0)',
      'Ma trận trọng số C',
      'Danh sách kề đảo ngược'
    ],
    answer: 1,
    explanation: 'Phần tử (Aᵈ)[i][j] trong phép nhân ma trận thông thường chính là SỐ LƯỢNG đường đi có độ dài đúng bằng d từ i đến j (nhân Boolean cho 1 nếu tồn tại, 0 nếu không). Còn ma trận đường đi P chỉ cho biết có tồn tại đường đi độ dài bất kỳ ≥ 1 hay không.'
  },
  {
    id: 'core-03',
    source: 'Đề cương & Trọng tâm',
    topic: 'trees',
    question: 'Khi cài đặt gián tiếp một cây tổng quát cấp d thông qua cây nhị phân, quy tắc chuyển đổi nào sau đây là ĐÚNG?',
    options: [
      'Con phải nhất → Con trái NP; Anh kế trước → Con phải NP',
      'Con trái nhất (con đầu tiên) → Con trái NP; Em kế cận → Con phải NP',
      'Nút cha → Con trái NP; Tất cả nút con → Con phải NP',
      'Chỉ chuyển được khi d = 2'
    ],
    answer: 1,
    explanation: 'Quy tắc chuẩn trong đề cương: Nút con trái nhất (con đầu tiên) của cây tổng quát trở thành nút con trái của cây nhị phân; nút em kế cận bên phải trên cây tổng quát trở thành nút con phải trên cây nhị phân.'
  },
  {
    id: 'core-04',
    source: 'Đề cương & Trọng tâm',
    topic: 'complexity',
    question: 'Cho hàm C dưới đây (Đề thi 2015 Câu 1). Độ phức tạp tính toán xấu nhất của hàm sum(m, n, K) là bao nhiêu?',
    code: 'int sum(int m, int n, int K) {\n    int s = 0;\n    for (int i = 0; i < m; i++) {\n        s += i;\n        if (i == K) {\n            for (int j = 0; j < n; j++) s += j;\n        }\n    }\n    return s;\n}',
    options: ['O(m × n)', 'O(m + n)', 'O(m²)', 'O(n log m)'],
    answer: 1,
    explanation: 'Cực dễ sập bẫy nhìn 2 vòng for rồi chọn O(m×n)! Vì điều kiện if (i == K) chỉ đúng TỐI ĐA 1 LẦN duy nhất khi 0 <= K < m, vòng lặp j chỉ chạy đúng 1 lần mất O(n). Cộng với vòng ngoài chạy m lần ⇒ tổng O(m + n).'
  },
  {
    id: 'core-05',
    source: 'Đề cương & Trọng tâm',
    topic: 'searching',
    question: 'Thời gian tìm kiếm trung bình một phần tử trong DANH SÁCH LIÊN KẾT ĐƠN gồm n phần tử ĐÃ ĐƯỢC SẮP XẾP là bao nhiêu? (Đề 2016 Câu 3b)',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    answer: 2,
    explanation: 'Dù đã sắp xếp, danh sách liên kết đơn KHÔNG hỗ trợ truy cập ngẫu nhiên chỉ số mid trong O(1) như mảng nên KHÔNG áp dụng được tìm kiếm nhị phân hiệu quả → vẫn phải duyệt tuần tự O(n)!'
  },
  {
    id: 'core-06',
    source: 'Đề cương & Trọng tâm',
    topic: 'heap',
    question: 'Thời gian tìm kiếm XẤU NHẤT một phần tử có khóa bất kỳ trong cây Heap (đống) có n đỉnh là bao nhiêu? (Đề 2016 Câu 3g)',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    answer: 2,
    explanation: 'Heap chỉ đảm bảo Cha ≥ Con (hoặc Cha ≤ Con), KHÔNG có tính chất Trái < Gốc < Phải như BST. Do đó tìm max/min ở gốc là O(1), nhưng tìm một khóa x bất kỳ phải quét tối đa toàn bộ n nút ⇒ O(n).'
  },
  {
    id: 'core-07',
    source: 'Đề cương & Trọng tâm',
    topic: 'graphs',
    question: 'Điều kiện cần và đủ để một đồ thị có hướng tồn tại thứ tự sắp xếp Topo (Topological Sort) là:',
    options: [
      'Đồ thị phải liên thông mạnh',
      'Đồ thị có hướng không có chu trình (DAG)',
      'Mọi đỉnh có bán bậc vào bằng bán bậc ra',
      'Trọng số mọi cung đều không âm'
    ],
    answer: 1,
    explanation: 'Nếu đồ thị có chu trình (VD A → B → A) thì không thể xếp A trước B đồng thời B trước A. Vậy thứ tự Topo chỉ tồn tại khi và chỉ khi đồ thị là DAG (có hướng không chu trình).'
  }
];

window.DSA_MCQS = [...window.DSA_MCQ_PART1, ...window.DSA_MCQ_PART2];
