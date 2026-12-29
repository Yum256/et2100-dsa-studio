// Ngân hàng Trắc nghiệm Phần 3 — Cập nhật từ Drive CK:
// ET2100 2022.1, ET2100 2022.2 (Mã 946), ET2100 2023.1 (Mã 540), và Đề Minh họa CK (đã kiểm chứng & sửa lỗi đáp án gốc!)
window.DSA_MCQ_PART3 = [
  // ================= ET2100 2022.1 =================
  {
    id: '221-02',
    source: 'ET2100 2022.1',
    topic: 'trees',
    question: 'Sử dụng cấu trúc dữ liệu nào là tối ưu để lưu trữ cây gia phả của một gia tộc (hoặc cơ cấu tổ chức các đơn vị trong trường đại học)?',
    options: ['Stack (Ngăn xếp)', 'Queue (Hàng đợi)', 'Tree / Binary Tree (Cây)', 'Mảng 1 chiều'],
    answer: 2,
    explanation: 'Gia phả hoặc cơ cấu tổ chức có quan hệ phân cấp cha–con (1 gốc phân nhánh xuống nhiều cấp) → Cấu trúc Cây (Tree) là tối ưu nhất.'
  },
  {
    id: '221-03',
    source: 'ET2100 2022.1',
    topic: 'storage',
    question: 'Trong các kiểu dữ liệu sau đây trong ngôn ngữ C, kiểu nào là kiểu dữ liệu vô hướng (đơn giản / nguyên thủy)?',
    options: ['Số nguyên (int)', 'Mảng (Array)', 'Danh sách liên kết (DSLK)', 'Tập hợp (Set)'],
    answer: 0,
    explanation: 'Kiểu vô hướng (scalar) chỉ lưu 1 giá trị đơn lẻ (int, float, char...). Mảng, DSLK, Tập hợp đều là cấu trúc dữ liệu có cấu trúc (chứa nhiều phần tử).'
  },
  {
    id: '221-05',
    source: 'ET2100 2022.1',
    topic: 'storage',
    question: 'Cho khai báo mảng trong C: short arr[] = {99, 67, 78, 56, 88, 90, 34, 85}; Biết mảng được cấp phát từ địa chỉ 1000 và sizeof(short) = 2 byte. Địa chỉ của arr[4] và arr[6] lần lượt là:',
    options: ['1004 và 1006', '1008 và 1012', '1016 và 1024', '1010 và 1014'],
    answer: 1,
    explanation: 'Công thức: &arr[i] = Base + i × sizeof(short).\n• &arr[4] = 1000 + 4 × 2 = 1008.\n• &arr[6] = 1000 + 6 × 2 = 1012.'
  },
  {
    id: '221-06',
    source: 'ET2100 2022.1',
    topic: 'complexity',
    question: 'Cho đoạn chương trình C: for (int i = 1; i < n; i *= 2) { /* O(1) */ }. Vòng lặp này thuộc kiểu tăng trưởng nào?',
    options: ['Linear — O(n)', 'Logarithmic — O(log n)', 'Nested — O(n²)', 'Quadratic — O(n²)'],
    answer: 1,
    explanation: 'Biến i nhân đôi sau mỗi bước (1, 2, 4, 8, ..., 2^k < n) ⇒ số bước k ≈ log₂(n) → Logarithmic O(log n).'
  },
  {
    id: '221-08',
    source: 'ET2100 2022.1',
    topic: 'storage',
    question: 'Danh sách liên kết nối vòng (Circular Linked List) được định nghĩa chính xác là danh sách liên kết mà:',
    options: [
      'Có hai con trỏ trỏ đến node đầu và node cuối của danh sách',
      'Con trỏ next của node cuối cùng trỏ quay về node đầu tiên (head)',
      'Mỗi node có hai con trỏ trỏ đến node trước và node sau nó',
      'Các node bắt buộc phải nằm liên tiếp thành vòng trong RAM'
    ],
    answer: 1,
    explanation: 'Đặc trưng của DSLK vòng là không có NULL ở cuối: tail->next trỏ ngược lại head (để tạo chu trình khép kín).'
  },
  {
    id: '221-09',
    source: 'ET2100 2022.1',
    topic: 'storage',
    question: 'Trong ngôn ngữ C, cho khai báo: char str1[] = "Hello"; và char str2[] = "CTDLGT"; Kích thước bộ nhớ (byte) được cấp phát lần lượt cho str1 và str2 là:',
    options: ['5 và 6', '6 và 7', '7 và 8', '4 và 6'],
    answer: 1,
    explanation: 'Bẫy cực hay trong C! Chuỗi ký tự kết thúc bằng ký tự NULL (\'\\0\') chiếm thêm 1 byte:\n• "Hello" có 5 chữ + 1 byte \'\\0\' = 6 byte.\n• "CTDLGT" có 6 chữ + 1 byte \'\\0\' = 7 byte.'
  },
  {
    id: '221-17',
    source: 'ET2100 2022.1',
    topic: 'complexity',
    question: 'Phương pháp đánh giá giải thuật bằng cách bấm giờ chạy trực tiếp chương trình trên máy tính có nhược điểm lớn nhất là:',
    options: [
      'Tốn nhiều dung lượng bộ nhớ RAM',
      'Không đồng bộ được đồng hồ hệ thống',
      'Phụ thuộc mạnh vào phần cứng, trình biên dịch và môi trường thử nghiệm',
      'Không thể đo được các thuật toán đệ quy'
    ],
    answer: 2,
    explanation: 'Cùng 1 thuật toán chạy trên CPU nhanh/chậm hoặc trình biên dịch khác nhau sẽ cho thời gian khác hẳn nhau → cần phân tích độ phức tạp toán học Big-O độc lập với máy.'
  },
  {
    id: '221-21',
    source: 'ET2100 2022.1',
    topic: 'sorting',
    question: 'Cho dãy khóa: { 5, 3, 6, 4, 0, 8, 1, 2, 9, 7 }. Trạng thái nào dưới đây BỊ SAI khi thực hiện các bước đầu của thuật toán Selection Sort (tăng dần)?',
    options: [
      '{ 0, 3, 6, 4, 5, 8, 1, 2, 9, 7 }',
      '{ 0, 1, 6, 4, 5, 8, 3, 2, 7, 9 }',
      '{ 0, 1, 2, 4, 5, 8, 3, 6, 9, 7 }',
      '{ 0, 1, 2, 3, 5, 8, 4, 6, 9, 7 }'
    ],
    answer: 1,
    explanation: 'Chạy Selection Sort từng bước:\n• Bước 1: đổi 0 ↔ 5 → {0, 3, 6, 4, 5, 8, 1, 2, 9, 7} (A đúng).\n• Bước 2: đổi 1 ↔ 3 → phải là {0, 1, 6, 4, 5, 8, 3, 2, 9, 7}! Đáp án B tự ý đảo 9 và 7 ở cuối mảng → SAI!\n• Bước 3: đổi 2 ↔ 6 → C đúng; Bước 4: đổi 3 ↔ 4 → D đúng.'
  },
  {
    id: '221-22',
    source: 'ET2100 2022.1',
    topic: 'graphs',
    question: 'Cấu trúc dữ liệu nào phù hợp nhất để biểu diễn các môn học có điều kiện tiên quyết và sắp xếp thứ tự đăng ký học tập tại đại học?',
    options: ['Stack', 'Queue', 'Binary Tree', 'Graph (Đồ thị có hướng — Topo Sort)'],
    answer: 3,
    explanation: 'Một môn có thể phụ thuộc vào nhiều môn tiên quyết và là tiên quyết của nhiều môn khác → Đồ thị có hướng không chu trình (DAG), giải bằng thuật toán Sắp xếp Topo.'
  },
  {
    id: '221-26',
    source: 'ET2100 2022.1',
    topic: 'storage',
    question: 'Trong ngôn ngữ C, cho mảng số nguyên arr. Cách nào sau đây truy cập đúng GIÁ TRỊ của phần tử thứ i (tương đương arr[i])?',
    options: ['*arr + i', 'arr + i', '*(i + arr)', 'Tất cả các cách trên'],
    answer: 2,
    explanation: 'Trong C, arr[i] được định nghĩa tương đương *(arr + i) và do phép cộng giao hoán nên bằng *(i + arr)!\n• *arr + i là lấy giá trị arr[0] rồi cộng thêm số i (SAI).\n• arr + i là ĐỊA CHỈ của arr[i], không phải giá trị (SAI).'
  },

  // ================= ET2100 2022.2 (Mã đề 946) =================
  {
    id: '222-01',
    source: 'ET2100 2022.2',
    topic: 'heap',
    question: 'Cho mảng: int A[] = { 11, 66, 22, 33, 44, 55 }; Cho biết trạng thái của mảng A sau khi thực hiện vun đống ban đầu (Max-Heap)?',
    options: [
      '66, 33, 55, 11, 44, 22',
      '66, 11, 55, 22, 33, 44',
      '55, 66, 22, 11, 33, 44',
      '66, 44, 55, 33, 11, 22'
    ],
    answer: 3,
    explanation: '1-indexed (n = 6), vun từ i = 3 về 1:\n• i=3 (22, con trái 55): đổi 22 ↔ 55 ⇒ 11, 66, 55, 33, 44, 22.\n• i=2 (66, con 33, 44): giữ nguyên.\n• i=1 (11, con 66, 55): đổi 11 ↔ 66 ⇒ 66, 11, 55, 33, 44, 22; tiếp vun i=2 (11 ↔ 44) ⇒ 66, 44, 55, 33, 11, 22.'
  },
  {
    id: '222-02',
    source: 'ET2100 2022.2',
    topic: 'sorting',
    question: 'Cho mảng: int A[] = { 55, 11, 66, 44, 99, 88, 33, 22, 77 }; Trạng thái của mảng A sau 2 vòng lặp đầu tiên của Selection Sort (tăng dần) là:',
    options: [
      '11, 22, 33, 44, 99, 88, 66, 55, 77',
      '11, 55, 66, 44, 99, 88, 33, 22, 77',
      '11, 55, 22, 66, 44, 99, 88, 33, 77',
      '11, 22, 66, 44, 99, 88, 33, 55, 77'
    ],
    answer: 3,
    explanation: '• Vòng 1: min = 11 (idx 1), đổi với 55 (idx 0) ⇒ 11, 55, 66, 44, 99, 88, 33, 22, 77.\n• Vòng 2: min đoạn [1..8] là 22 (idx 7), đổi với 55 (idx 1) ⇒ 11, 22, 66, 44, 99, 88, 33, 55, 77.'
  },
  {
    id: '222-03',
    source: 'ET2100 2022.2',
    topic: 'trees',
    question: 'Đưa lần lượt các phần tử của mảng A = { 55, 66, 11, 44, 77, 99, 88, 22, 33 } vào cây cân bằng AVL. Thứ tự duyệt cây theo thứ tự trước (preOrder) là:',
    options: [
      '33, 22, 44, 11, 88, 99, 77, 66, 55',
      '55, 11, 44, 22, 33, 66, 77, 99, 88',
      '11, 33, 44, 22, 66, 88, 99, 77, 55',
      '55, 22, 11, 44, 33, 77, 66, 99, 88'
    ],
    answer: 3,
    explanation: '• Chèn 55, 66, 11, 44, 77: cân bằng.\n• Chèn 99 (R của 77) → lệch RR tại 66 → xoay trái tại 66 thành 77[L:66, R:99].\n• Chèn 88 (L của 99): vẫn cân bằng (h(77)=3, h(11)=2).\n• Chèn 22 (L của 44) → lệch RL tại 11 (11-44-22) → xoay kép RL đưa trung vị 22 lên: 22[L:11, R:44].\n• Chèn 33 (L của 44): vẫn cân bằng!\n• Duyệt PreOrder (NLR): 55, 22, 11, 44, 33, 77, 66, 99, 88.'
  },
  {
    id: '222-04',
    source: 'ET2100 2022.2',
    topic: 'trees',
    question: 'Đưa lần lượt các phần tử của mảng A = { 55, 66, 11, 44, 77, 99, 88, 22, 33 } vào cây nhị phân tìm kiếm (BST). Thứ tự duyệt theo thứ tự sau (postOrder) là:',
    options: [
      '55, 11, 44, 22, 33, 66, 77, 99, 88',
      '11, 33, 44, 22, 66, 88, 99, 77, 55',
      '33, 22, 44, 11, 88, 99, 77, 66, 55',
      '55, 22, 11, 44, 33, 77, 66, 99, 88'
    ],
    answer: 2,
    explanation: '• Cây con trái của 55: 11 → R:44 → L:22 → R:33 ⇒ LRN = 33, 22, 44, 11.\n• Cây con phải của 55: 66 → R:77 → R:99 → L:88 ⇒ LRN = 88, 99, 77, 66.\n→ Toàn cây (Trái - Phải - Gốc): 33, 22, 44, 11, 88, 99, 77, 66, 55.'
  },
  {
    id: '222-05',
    source: 'ET2100 2022.2',
    topic: 'sorting',
    question: 'Cho mảng: int A[] = { 55, 11, 66, 22, 99, 88, 33, 44, 77 }; Trạng thái của mảng A sau lần phân đoạn (Partition) đầu tiên với phần tử chốt là A[0] = 55 là:',
    options: [
      '33, 11, 44, 22, 55, 88, 99, 66, 77',
      '44, 33, 22, 11, 55, 88, 99, 66, 77',
      '66, 99, 88, 77, 55, 44, 33, 22, 11',
      '33, 11, 44, 22, 55, 99, 88, 66, 77'
    ],
    answer: 0,
    explanation: 'Chốt đầu pivot = 55:\n• i ở 66 (2), j ở 44 (7) → đổi: 55, 11, 44, 22, 99, 88, 33, 66, 77.\n• i ở 99 (4), j ở 33 (6) → đổi: 55, 11, 44, 22, 33, 88, 99, 66, 77.\n• i dừng ở 88 (5), j dừng ở 33 (4) (i > j) → đổi chốt 55 với 33 ⇒ 33, 11, 44, 22, 55, 88, 99, 66, 77.'
  },
  {
    id: '222-06',
    source: 'ET2100 2022.2',
    topic: 'searching',
    question: 'Biến middle được tính bao nhiêu lần khi gọi hàm Search() tìm x = 66 dưới đây?',
    code: 'int A[] = { 11, 22, 33, 44, 55, 66, 77, 88, 99 };\nint x = 66;\nint Search() {\n    int first = 0, last = 8;\n    while (last >= first) {\n        int middle = (first + last) / 2;\n        int comp = A[middle] - x;\n        if (comp == 0) return middle;\n        if (comp < 0) first = middle + 1;\n        else last = middle - 1;\n    }\n    return -1;\n}',
    options: ['3', '2', '4', '1'],
    answer: 0,
    explanation: '• Lần 1: first=0, last=8 → middle = 4 (A[4]=55 < 66) → first = 5.\n• Lần 2: first=5, last=8 → middle = 6 (A[6]=77 > 66) → last = 5.\n• Lần 3: first=5, last=5 → middle = 5 (A[5]=66 == 66) → return!\n→ Tổng cộng middle được tính 3 lần.'
  },
  {
    id: '222-07',
    source: 'ET2100 2022.2',
    topic: 'trees',
    question: 'Cây nhị phân hoàn chỉnh được lưu trữ bằng mảng: int A[] = { 55, 66, 11, 33, 44, 22 }; Thứ tự các giá trị khi duyệt cây theo thứ tự giữa (inOrder) là:',
    options: [
      '66, 55, 22, 33, 44, 11',
      '55, 66, 33, 44, 11, 22',
      '33, 66, 44, 55, 22, 11',
      '33, 44, 66, 22, 11, 55'
    ],
    answer: 2,
    explanation: 'Cây nhị phân từ mảng (0-indexed): Gốc A[0]=55; Trái A[1]=66 (L: A[3]=33, R: A[4]=44); Phải A[2]=11 (L: A[5]=22).\nDuyệt LNR: (33, 66, 44) → 55 → (22, 11) ⇒ 33, 66, 44, 55, 22, 11.'
  },
  {
    id: '222-08',
    source: 'ET2100 2022.2',
    topic: 'graphs',
    question: 'Đồ thị có hướng được lưu trữ trong ma trận kề dưới đây. Thứ tự các nút khi duyệt theo chiều rộng (BFS) bắt đầu từ nút E là:',
    visualHtml: '<table class="dsa-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody><tr><th>A</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><th>B</th><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><th>C</th><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><th>D</th><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><th>E</th><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><th>F</th><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr></tbody></table>',
    options: ['E D A F C B', 'E A F B C D', 'B E D A F C', 'E A D F B C'],
    answer: 3,
    explanation: 'Các cung ra: E→{A,D}, A→{F}, D→{A,B}, F→{B,D}, B→{C}, C→{E}.\n• Lấy E → thêm A, D: Queue [A, D]\n• Lấy A → thêm F: Queue [D, F]\n• Lấy D → thêm B (A đã thăm): Queue [F, B]\n• Lấy F → (B, D đã thăm)\n• Lấy B → thêm C: Queue [C] → Lấy C.\n→ BFS: E, A, D, F, B, C.'
  },
  {
    id: '222-10',
    source: 'ET2100 2022.2',
    topic: 'graphs',
    question: 'Đồ thị có hướng được lưu trữ trong ma trận kề dưới đây. Thứ tự các nút khi duyệt theo chiều sâu (DFS) bắt đầu từ nút B (ưu tiên thứ tự chữ cái) là:',
    visualHtml: '<table class="dsa-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody><tr><th>A</th><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><th>B</th><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><th>C</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><th>D</th><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><th>E</th><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><th>F</th><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr></tbody></table>',
    options: ['B A C F D E', 'B D A F C E', 'A E D E F B', 'B C A F D E'],
    answer: 0,
    explanation: 'DFS ưu tiên chữ cái bắt đầu từ B:\nB → A (trước E) → C (B đã thăm) → F → D (A đã thăm) → E (C đã thăm).\n→ Thứ tự: B, A, C, F, D, E.'
  },
  {
    id: '222-12',
    source: 'ET2100 2022.2',
    topic: 'graphs',
    question: 'Cho đồ thị vô hướng lưu bởi ma trận trọng số dưới đây (0 là không có cạnh). Thứ tự các cặp đỉnh của cây khung nhỏ nhất xây dựng bằng thuật toán Kruskal là:',
    visualHtml: '<table class="dsa-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody><tr><th>A</th><td>0</td><td>2</td><td>0</td><td>3</td><td>3</td><td>0</td></tr><tr><th>B</th><td>2</td><td>0</td><td>4</td><td>2</td><td>2</td><td>0</td></tr><tr><th>C</th><td>0</td><td>4</td><td>0</td><td>0</td><td>1</td><td>4</td></tr><tr><th>D</th><td>3</td><td>2</td><td>0</td><td>0</td><td>0</td><td>3</td></tr><tr><th>E</th><td>3</td><td>2</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><th>F</th><td>0</td><td>0</td><td>4</td><td>3</td><td>0</td><td>0</td></tr></tbody></table>',
    options: [
      'CE, AB, BD, BE, DF',
      'CE, AB, BD, BE, BC',
      'CE, AB, BD, BE, AE',
      'CE, AB, BD, BE, AD'
    ],
    answer: 0,
    explanation: 'Sắp cạnh tăng dần: CE(1), AB(2), BD(2), BE(2) → chọn 4 cạnh này nối thông {A,B,C,D,E}. Tiếp theo AD(3) và AE(3) đều tạo chu trình → BỎ. Chọn DF(3) nối đỉnh F vào (đủ 5 cạnh!).\n→ Thứ tự: CE, AB, BD, BE, DF.'
  },
  {
    id: '222-13',
    source: 'ET2100 2022.2',
    topic: 'recursion',
    question: 'Cho hàm đệ quy C sau. Giá trị của Fn(8) là bao nhiêu?',
    code: 'int Fn(int t) {\n    return t < 3 ? 1 : Fn(t - 1) + Fn(t - 2);\n}',
    options: ['13', '34', '55', '21'],
    answer: 3,
    explanation: 'Dãy Fibonacci với F(1)=1, F(2)=1:\nF(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8, F(7)=13, F(8)=21.'
  },

  // ================= ET2100 2023.1 (Mã đề 540) =================
  {
    id: '231-01',
    source: 'ET2100 2023.1',
    topic: 'linear',
    question: 'Dùng cấu trúc dữ liệu nào là tối ưu để hệ điều hành thực hiện cơ chế gọi hàm (và quay về sau khi hàm con kết thúc)?',
    options: ['Hàng đợi (Queue)', 'Ngăn xếp (Stack)', 'Cây (Tree)', 'Đồ thị (Graph)'],
    answer: 1,
    explanation: 'Hàm nào được gọi sau cùng phải thực thi xong và trả về trước tiên (LIFO) → Ngăn xếp lời gọi (Call Stack).'
  },
  {
    id: '231-03',
    source: 'ET2100 2023.1',
    topic: 'sorting',
    question: 'Cho mảng: int A[] = { 55, 66, 11, 22, 99, 88, 33, 77, 44 }; Trạng thái của mảng A sau lần phân đoạn (Partition) đầu tiên với phần tử chốt A[0] = 55 là:',
    options: [
      '33, 11, 44, 22, 55, 88, 99, 66, 77',
      '33, 11, 44, 22, 55, 99, 88, 66, 77',
      '33, 44, 11, 22, 55, 99, 88, 77, 66',
      '33, 44, 11, 22, 55, 88, 99, 77, 66'
    ],
    answer: 3,
    explanation: 'Chốt pivot = 55:\n• i ở 66 (1), j ở 44 (8) → đổi: 55, 44, 11, 22, 99, 88, 33, 77, 66.\n• i ở 99 (4), j ở 33 (6) → đổi: 55, 44, 11, 22, 33, 88, 99, 77, 66.\n• i dừng ở 88 (5), j dừng ở 33 (4) (i > j) → đổi 55 ↔ 33 ⇒ 33, 44, 11, 22, 55, 88, 99, 77, 66.'
  },
  {
    id: '231-04',
    source: 'ET2100 2023.1',
    topic: 'complexity',
    question: 'Cho biết độ phức tạp tính toán của đoạn code C: while (--N) { /* O(1) */ } (với N nguyên dương)?',
    options: ['O(N)', 'O(N²)', 'O(log N)', 'O(N log N)'],
    answer: 0,
    explanation: 'Mỗi vòng lặp giảm N đi 1 đơn vị (bước nhảy hằng số -1) cho tới khi N == 0 → lặp N - 1 lần ⇒ O(N).'
  },
  {
    id: '231-07',
    source: 'ET2100 2023.1',
    topic: 'searching',
    question: 'Với mảng A[] = {11, 22, 33, 44, 55, 66, 77, 88, 99} và x = 22, biến middle trong tìm kiếm nhị phân (first=0, last=8) được tính bao nhiêu lần?',
    options: ['3', '4', '1', '2'],
    answer: 3,
    explanation: '• Lần 1: first=0, last=8 → middle = 4 (A[4]=55 > 22) → last = 3.\n• Lần 2: first=0, last=3 → middle = 1 (A[1]=22 == 22) → tìm thấy!\n→ Tính middle đúng 2 lần.'
  },
  {
    id: '231-08',
    source: 'ET2100 2023.1',
    topic: 'searching',
    question: 'Cho biết hàm C Search() dưới đây trả về vị trí của phần tử nào trong mảng A?',
    code: 'int Search(int *A, int N, int x) {\n    int k = -1;\n    for (int i = 0; i < N; i++) {\n        if (A[i] > x) return i;\n    }\n    return k;\n}',
    options: [
      'Phần tử cuối cùng lớn hơn x',
      'Phần tử cuối cùng nhỏ hơn x',
      'Phần tử đầu tiên lớn hơn x',
      'Phần tử đầu tiên nhỏ hơn x'
    ],
    answer: 2,
    explanation: 'Duyệt từ đầu mảng (i = 0 → N-1), ngay khi gặp phần tử đầu tiên thỏa A[i] > x thì lập tức return i!'
  },
  {
    id: '231-10',
    source: 'ET2100 2023.1',
    topic: 'heap',
    question: 'Cho mảng: int A[] = { 22, 66, 55, 11, 44, 33 }; Trạng thái của mảng A sau khi thực hiện vun đống ban đầu (Max-Heap) là:',
    options: [
      '66, 55, 44, 33, 11, 22',
      '66, 44, 55, 22, 11, 33',
      '66, 44, 55, 11, 22, 33',
      '66, 55, 33, 44, 11, 22'
    ],
    answer: 2,
    explanation: '1-indexed (n = 6), vun từ i = 3 về 1:\n• i=3 (55; con 33): OK; i=2 (66; con 11, 44): OK.\n• i=1 (22; con 66, 55): đổi 22 ↔ 66 ⇒ 66, 22, 55, 11, 44, 33; tiếp vun i=2 (22 ↔ 44) ⇒ 66, 44, 55, 11, 22, 33.'
  },

  // ================= ĐỀ MINH HỌA CK (Đã kiểm chứng & sửa 4 lỗi sai của đáp án gốc!) =================
  {
    id: 'mh-01',
    source: 'Đề Minh họa CK',
    topic: 'complexity',
    question: 'Xác định độ phức tạp Big-O của đoạn mã C sau:',
    code: 'int count = 0;\nfor (int i = n; i > 0; i /= 2) {\n    for (int j = 0; j < i; j++) count++;\n}',
    options: ['O(n log n)', 'O(n)', 'O(log n)', 'O(n²)'],
    answer: 1,
    explanation: 'Bẫy kinh điển! Vòng trong chạy lần lượt n, n/2, n/4, n/8, ..., 1 lần.\nTổng cấp số nhân: n + n/2 + n/4 + ... + 1 < 2n ⇒ Độ phức tạp là O(n) (KHÔNG phải O(n log n)!).'
  },
  {
    id: 'mh-02',
    source: 'Đề Minh họa CK',
    topic: 'recursion',
    question: 'Cho hàm đệ quy C dưới đây, hãy tính giá trị của F(5):',
    code: 'int F(int n) {\n    if (n <= 1) return 1;\n    return F(n - 1) + F(n - 2) + 1;\n}',
    options: ['8', '13', '15', '19'],
    answer: 2,
    explanation: 'Tính lần lượt từ dưới lên:\n• F(0) = 1, F(1) = 1\n• F(2) = 1 + 1 + 1 = 3\n• F(3) = 3 + 1 + 1 = 5\n• F(4) = 5 + 3 + 1 = 9\n• F(5) = 9 + 5 + 1 = 15.'
  },
  {
    id: 'mh-03',
    source: 'Đề Minh họa CK',
    topic: 'storage',
    question: 'Cho mảng 2 chiều int A[10][20] lưu trữ liên tiếp theo hàng (Row-major) trong C. Biết Base(A) = 1000, sizeof(int) = 4. Địa chỉ của A[5][10] là:',
    options: ['1440', '1400', '1220', '1240'],
    answer: 0,
    explanation: 'Công thức Row-major: Addr(A[i][j]) = Base + (i × Số_cột + j) × sizeof(T).\n= 1000 + (5 × 20 + 10) × 4 = 1000 + 110 × 4 = 1440.'
  },
  {
    id: 'mh-06',
    source: 'Đề Minh họa CK',
    topic: 'linear',
    question: 'Biểu thức hậu tố (Postfix) tương ứng với biểu thức trung tố A + B * (C - D) / E là:',
    options: ['A B C D - * E / +', 'A B + C D - * E /', 'A B * C D - E / +', 'A B C D E - * / +'],
    answer: 0,
    explanation: '• (C - D) → C D -\n• B * (C - D) → B C D - *\n• ... / E → B C D - * E /\n• A + ... → A B C D - * E / +.'
  },
  {
    id: 'mh-07',
    source: 'Đề Minh họa CK',
    topic: 'linear',
    question: 'Cho hàng đợi vòng (Circular Queue) kích thước N = 5 (chỉ số 0..4), hiện đang không rỗng với front = 3, rear = 1 (rear trỏ vào phần tử cuối). Số phần tử hiện có trong hàng đợi là:',
    options: ['2', '3', '4', '1'],
    answer: 2,
    explanation: 'Công thức số phần tử hàng đợi vòng: (rear - front + N) % N + 1 = (1 - 3 + 5) % 5 + 1 = 3 + 1 = 4.\nĐếm trực tiếp các chỉ số từ front đến rear: 3 → 4 → 0 → 1 (đúng 4 phần tử!).'
  },
  {
    id: 'mh-09',
    source: 'Đề Minh họa CK',
    topic: 'sorting',
    question: 'Cho mảng A = {25, 10, 30, 15, 20, 5}. Sau lần phân đoạn (Partition) đầu tiên của Quick Sort với chốt đầu Pivot = 25, mảng có dạng:',
    options: [
      '{10, 5, 15, 20, 25, 30}',
      '{25, 10, 5, 15, 20, 30}',
      '{5, 10, 15, 20, 25, 30}',
      '{20, 10, 5, 15, 25, 30}'
    ],
    answer: 3,
    explanation: 'Chốt đầu 25: i dừng ở 30 (idx 2), j dừng ở 5 (idx 5) → đổi 30 ↔ 5 ⇒ {25, 10, 5, 15, 20, 30}.\nTiếp: i ở 30 (5), j ở 20 (4) (i > j) → đổi chốt 25 ↔ 20 ⇒ {20, 10, 5, 15, 25, 30}.'
  },
  {
    id: 'mh-10',
    source: 'Đề Minh họa CK',
    topic: 'sorting',
    question: 'Cho mảng A = {45, 20, 50, 30, 10, 60}. Thực hiện phân đoạn (Partition) lần đầu với chốt đầu Pivot = 45, mảng thu được là:',
    options: [
      '{30, 20, 10, 45, 50, 60}',
      '{45, 20, 30, 10, 50, 60}',
      '{20, 30, 10, 45, 50, 60}',
      '{10, 20, 30, 50, 60, 45}'
    ],
    answer: 0,
    explanation: 'Chốt đầu 45: i ở 50 (2), j ở 10 (4) → đổi 50 ↔ 10 ⇒ {45, 20, 10, 30, 50, 60}.\nTiếp: i ở 50 (4), j ở 30 (3) (i > j) → đổi 45 ↔ 30 ⇒ {30, 20, 10, 45, 50, 60}.'
  },
  {
    id: 'mh-11',
    source: 'Đề Minh họa CK',
    topic: 'trees',
    question: 'Chèn lần lượt các phần tử 6, 4, 3, 7, 5, 2, 1 thành cây nhị phân tìm kiếm (BST). Sau khi cân bằng toàn cục bằng thuật toán DSW rồi duyệt cây theo thứ tự giữa (In-order), ta được kết quả:',
    options: ['1 3 2 4 6 5 7', '1 2 3 4 5 6 7', '4 3 1 2 6 5 7', '1 3 2 4 5 6 7'],
    answer: 1,
    explanation: 'Thuật toán DSW chỉ thực hiện các phép xoay bảo toàn tính chất BST. Mà duyệt thứ tự giữa (In-order LNR) của MỌI cây BST hợp lệ luôn cho ra dãy khóa tăng dần: 1 2 3 4 5 6 7! (Lưu ý: file đáp án gốc ghi nhầm D).'
  },
  {
    id: 'mh-13',
    source: 'Đề Minh họa CK',
    topic: 'trees',
    question: 'Chèn lần lượt các khóa {10, 20, 30, 40, 50} vào cây AVL rỗng. Gốc của cây AVL sau cùng là:',
    options: ['10', '20', '30', '40'],
    answer: 1,
    explanation: 'Cẩn thận bẫy! Trace từng bước:\n• Chèn 10, 20, 30 → lệch RR tại 10 → xoay trái tại 10 ⇒ gốc 20 (L:10, R:30).\n• Chèn 40 (R của 30) → cân bằng (BF(20) = -1).\n• Chèn 50 (R của 40) → nút đầu tiên mất cân bằng từ dưới lên là 30 (BF=-2) → xoay trái tại 30 thành 40[L:30, R:50].\n• Lúc này gốc 20 có L:10 (h=1) và R:40 (h=2) → BF(20) = -1 (ĐÃ CÂN BẰNG!) ⇒ Gốc vẫn là 20! (File đáp án gốc nhầm thành 30).'
  },
  {
    id: 'mh-15',
    source: 'Đề Minh họa CK',
    topic: 'heap',
    question: 'Cho mảng A = {4, 10, 3, 5, 1}. Sau khi vun đống Max-Heap từ dưới lên, mảng thu được là:',
    options: ['{10, 5, 3, 4, 1}', '{10, 4, 3, 5, 1}', '{10, 5, 4, 3, 1}', '{10, 5, 1, 4, 3}'],
    answer: 0,
    explanation: '1-indexed (n = 5), vun từ i = 2 về 1:\n• i=2 (10; con 5, 1): OK.\n• i=1 (4; con 10, 3): đổi 4 ↔ 10 ⇒ {10, 4, 3, 5, 1}; vun tiếp tại i=2 (4; con 5, 1) → đổi 4 ↔ 5 ⇒ {10, 5, 3, 4, 1}.'
  },
  {
    id: 'mh-16',
    source: 'Đề Minh họa CK',
    topic: 'heap',
    question: 'Trong một cây Max-Heap (có hơn 1 phần tử), phần tử có giá trị NHỎ NHẤT chắc chắn luôn nằm ở đâu?',
    options: ['Tại nút gốc', 'Tại một trong các nút lá', 'Tại con trái của gốc', 'Tại con phải của gốc'],
    answer: 1,
    explanation: 'Trong Max-Heap mọi nút cha đều ≥ các nút con của nó. Nếu phần tử nhỏ nhất có con thì con nó phải nhỏ hơn nữa (vô lý) ⇒ phần tử nhỏ nhất chắc chắn nằm ở một trong các nút lá!'
  },
  {
    id: 'mh-17',
    source: 'Đề Minh họa CK',
    topic: 'graphs',
    question: 'Một đồ thị vô hướng liên thông gồm 10 đỉnh cần có TỐI THIỂU bao nhiêu cạnh?',
    options: ['8', '9', '10', '45'],
    answer: 1,
    explanation: 'Đồ thị vô hướng liên thông ít cạnh nhất chính là một Cây khung gồm đúng V - 1 = 10 - 1 = 9 cạnh.'
  },
  {
    id: 'mh-18',
    source: 'Đề Minh họa CK',
    topic: 'graphs',
    question: 'Thuật toán tìm đường đi ngắn nhất Dijkstra KHÔNG đảm bảo kết quả đúng trong trường hợp nào?',
    options: ['Đồ thị có chu trình dương', 'Đồ thị có hướng', 'Đồ thị có cạnh trọng số âm', 'Đồ thị vô hướng'],
    answer: 2,
    explanation: 'Dijkstra dựa trên giả định tham lam rằng đi thêm cạnh sẽ không bao giờ làm giảm tổng khoảng cách — giả định này bị phá vỡ khi có cạnh trọng số âm!'
  },
  {
    id: 'mh-19',
    source: 'Đề Minh họa CK',
    topic: 'graphs',
    question: 'Cho dự án 5 công việc {1, 2, 3, 4, 5} với các ràng buộc: 1→2, 1→3, 2→4, 3→4, 2→5. Thứ tự thực hiện nào sau đây là một sắp xếp Topo HỢP LỆ?',
    options: ['1, 3, 2, 5, 4', '1, 2, 5, 4, 3', '1, 2, 4, 5, 3', '1, 4, 2, 3, 5'],
    answer: 0,
    explanation: 'Kiểm tra A (1, 3, 2, 5, 4): 1 trước 2 & 3 (OK); 2 trước 4 & 5 (OK); 3 trước 4 (OK) → Thỏa hết! Các đáp án B, C, D đều để 4 đứng trước 3 (vi phạm 3→4).'
  },
  {
    id: 'mh-20',
    source: 'Đề Minh họa CK',
    topic: 'storage',
    question: 'Cho hàm C đệ quy mystery(head) dưới đây. Nếu danh sách ban đầu là 1 → 2 → 3 → 4 → 5 → 6, sau khi gọi head = mystery(head), thứ tự danh sách mới là:',
    code: 'typedef struct Node { int data; struct Node *next; } Node;\n\nNode* mystery(Node *head) {\n    if (head == NULL || head->next == NULL) return head;\n    Node *remaining = mystery(head->next->next);\n    Node *newHead = head->next;\n    head->next->next = head;\n    head->next = remaining;\n    return newHead;\n}',
    options: [
      '2 → 1 → 4 → 3 → 6 → 5',
      '6 → 5 → 4 → 3 → 2 → 1',
      '2 → 1 → 3 → 4 → 5 → 6',
      '1 → 3 → 5 → 2 → 4 → 6'
    ],
    answer: 0,
    explanation: 'Đây là thuật toán Hoán đổi từng cặp nút liền kề (Pairwise Swap): giữ newHead = nút thứ 2, đảo chiều nút 2 → nút 1, rồi nối nút 1 tới kết quả đệ quy phần còn lại.\n(1,2) → (2,1); (3,4) → (4,3); (5,6) → (6,5) ⇒ 2 → 1 → 4 → 3 → 6 → 5.'
  },
  {
    id: 'mh-21',
    source: 'Đề Minh họa CK',
    topic: 'recursion',
    question: 'Cho hàm đệ quy C dưới đây. Kết quả in ra màn hình khi gọi f(4) là:',
    code: 'void f(int n) {\n    if (n > 0) {\n        f(n - 1);\n        printf("%d ", n);\n        f(n - 1);\n    }\n}',
    options: [
      '1 2 1 3 1 2 1 4 1 2 1 3 1 2 1',
      '4 3 2 1 1 2 3 4',
      '1 2 3 4 4 3 2 1',
      '1 2 3 4'
    ],
    answer: 0,
    explanation: '• f(1) = "1"\n• f(2) = f(1) 2 f(1) = "1 2 1"\n• f(3) = f(2) 3 f(2) = "1 2 1 3 1 2 1"\n• f(4) = f(3) 4 f(3) = "1 2 1 3 1 2 1 4 1 2 1 3 1 2 1" (15 số = 2⁴ - 1).'
  },
  {
    id: 'mh-22',
    source: 'Đề Minh họa CK',
    topic: 'graphs',
    question: 'Cấu trúc dữ liệu tối ưu thường được dùng trong thuật toán Kruskal để kiểm tra nhanh xem thêm một cạnh có tạo thành chu trình hay không là:',
    options: ['Ma trận kề', 'Disjoint Set (Union-Find)', 'Stack', 'Queue'],
    answer: 1,
    explanation: 'Disjoint Set Union (DSU / Union-Find) kiểm tra 2 đỉnh đã cùng thành phần liên thông hay chưa và hợp nhất 2 tập trong thời gian gần như O(1)!'
  },
  {
    id: 'mh-23',
    source: 'Đề Minh họa CK',
    topic: 'searching',
    question: 'Cho bảng băm kích thước M = 11, hàm băm h(k) = k % 11, xử lý đụng độ bằng Dò tuyến tính (Linear Probing). Chèn lần lượt các khóa: 12, 25, 45, 15, 1. Khóa 1 sẽ nằm ở chỉ số (index) nào?',
    options: ['1', '5', '3', '4'],
    answer: 1,
    explanation: 'Trace từng khóa:\n• 12 % 11 = 1 → ô [1]\n• 25 % 11 = 3 → ô [3]\n• 45 % 11 = 1 (đụng ô 1) → dò sang ô [2]\n• 15 % 11 = 4 → ô [4]\n• 1 % 11 = 1 (ô 1, 2, 3, 4 đều đã kín!) → dò tuyến tính tới ô trống đầu tiên là [5]!\n(Lưu ý: file đáp án gốc ghi nhầm A).'
  },
  {
    id: 'mh-26',
    source: 'Đề Minh họa CK',
    topic: 'graphs',
    question: 'Để kiểm tra xem một đồ thị vô hướng có chứa chu trình hay không, ta có thể sử dụng:',
    options: ['Chỉ dùng được DFS', 'Chỉ dùng được BFS', 'Cả DFS và BFS đều kiểm tra được', 'Không thể dùng duyệt đồ thị'],
    answer: 2,
    explanation: 'Cả DFS và BFS đều phát hiện được chu trình trên đồ thị vô hướng: khi đang ở đỉnh u mà gặp đỉnh kề v ĐÃ THĂM và v không phải là cha trực tiếp (parent[u]) của u ⇒ có chu trình!'
  },
  {
    id: 'mh-29',
    source: 'Đề Minh họa CK',
    topic: 'graphs',
    question: 'Cho đồ thị vô hướng với danh sách kề: A:{B,C,D}, B:{A,E,F}, C:{A,F}, D:{A,G}, E:{B}, F:{B,C}, G:{D}. Thứ tự duyệt DFS bắt đầu từ A (ưu tiên đỉnh nhỏ theo bảng chữ cái) là:',
    options: [
      'A → B → E → F → C → D → G',
      'A → B → C → D → E → F → G',
      'A → B → E → C → F → D → G',
      'A → B → F → C → E → D → G'
    ],
    answer: 0,
    explanation: 'Từ A đi B → từ B đi E (hết nhánh, lùi về B) → sang F → sang C (hết nhánh, lùi về A) → sang D → sang G.\n→ A → B → E → F → C → D → G.'
  },
  {
    id: 'mh-31',
    source: 'Đề Minh họa CK',
    topic: 'graphs',
    question: 'Cho đồ thị vô hướng có trọng số: (A,B)=4, (A,C)=2, (B,C)=1, (B,D)=5, (C,D)=8, (C,E)=10, (D,E)=2. Độ dài đường đi ngắn nhất từ A đến D và từ A đến E lần lượt là:',
    options: ['D = 10, E = 12', 'D = 8, E = 10', 'D = 9, E = 11', 'D = 9, E = 12'],
    answer: 1,
    explanation: 'Cẩn thận bẫy cạnh (B,C)=1! Chạy Dijkstra từ A:\n• Chốt A(0): C=2, B=4.\n• Chốt C(2): cập nhật B = min(4, 2+1) = 3! D=10, E=12.\n• Chốt B(3): cập nhật D = min(10, 3+5) = 8!\n• Chốt D(8): cập nhật E = min(12, 8+2) = 10!\n→ Đường đi A→C→B→D→E cho D = 8, E = 10 (file đáp án gốc quên giảm B xuống 3 nên ghi nhầm C).'
  },
  {
    id: 'mh-32',
    source: 'Đề Minh họa CK',
    topic: 'graphs',
    question: 'Cho đồ thị vô hướng 5 đỉnh với các cạnh: (A,B)=1, (A,C)=3, (B,C)=3, (B,D)=6, (C,D)=4, (C,E)=2, (D,E)=5. Tổng trọng số của cây khung cực tiểu (MST) là:',
    options: ['10', '11', '13', '15'],
    answer: 0,
    explanation: 'Kruskal chọn 4 cạnh nhỏ nhất không tạo chu trình: (A,B)=1, (C,E)=2, (A,C)=3, (C,D)=4.\nTổng trọng số = 1 + 2 + 3 + 4 = 10.'
  },
  {
    id: 'mh-34',
    source: 'Đề Minh họa CK',
    topic: 'trees',
    question: 'Thuật toán DSW (Day–Stout–Warren) được sử dụng để làm gì và giai đoạn 1 biến cây thành cấu trúc gì?',
    options: [
      'Cân bằng cục bộ cây AVL sau mỗi lần chèn bằng xoay trái',
      'Biến BST thành cây lệch phải hoàn toàn (Backbone/Vine — không có con trái), sau đó xoay trái để cân bằng lại toàn cục với bộ nhớ O(1)',
      'Biến BST thành cây lệch trái hoàn toàn để duyệt tiền tự',
      'Tìm đường đi ngắn nhất trên cây nhị phân có trọng số'
    ],
    answer: 1,
    explanation: 'DSW gồm 2 pha (O(n) thời gian, O(1) bộ nhớ phụ):\n• Pha 1: Xoay phải liên tiếp để biến BST thành "xương sống" (Backbone/Vine) nghiêng hoàn toàn sang phải (không nút nào có con trái).\n• Pha 2: Thực hiện các đợt xoay trái có tính toán để nén xương sống thành cây cân bằng hoàn hảo.'
  },
  {
    id: 'mh-36',
    source: 'Đề Minh họa CK',
    topic: 'trees',
    question: 'Số lượng nút TỐI THIỂU N(h) của một cây cân bằng AVL có chiều cao h (quy ước lá cao 1, cây rỗng cao 0) tuân theo hệ thức truy hồi nào?',
    options: [
      'N(h) = 2 × N(h - 1) + 1',
      'N(h) = N(h - 1) + N(h - 2) + 1',
      'N(h) = 2ʰ - 1',
      'N(h) = N(h - 1) + 1'
    ],
    answer: 1,
    explanation: 'Để cây AVL cao h có ít nút nhất, 1 cây con phải cao h-1 (để đạt chiều cao h) và cây con kia chỉ cần cao h-2 (để vẫn giữ |BF| ≤ 1) cộng thêm 1 nút gốc ⇒ N(h) = N(h-1) + N(h-2) + 1 (tăng theo cấp số Fibonacci → chứng minh h = O(log n)!).'
  },
  {
    id: 'mh-37',
    source: 'Đề Minh họa CK',
    topic: 'trees',
    question: 'Cho đoạn code C kiểm tra cây AVL dưới đây. Độ phức tạp thời gian XẤU NHẤT (khi cây bị lệch 1 bên) của hàm isAVL(root) là:',
    code: 'int height(Node *N) {\n    if (N == NULL) return 0;\n    int l = height(N->left), r = height(N->right);\n    return 1 + (l > r ? l : r);\n}\nint isAVL(Node *root) {\n    if (root == NULL) return 1;\n    int lh = height(root->left), rh = height(root->right);\n    if (abs(lh - rh) <= 1 && isAVL(root->left) && isAVL(root->right))\n        return 1;\n    return 0;\n}',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
    answer: 2,
    explanation: 'Tại mỗi nút, hàm isAVL lại gọi height() tính lại từ đầu (O(n) trên cây lệch). Trên n nút, tổng số phép toán là n + (n-1) + ... + 1 = O(n²). (Muốn O(n) phải tính chiều cao từ dưới lên trong cùng 1 lần duyệt!).'
  },
  {
    id: 'mh-38',
    source: 'Đề Minh họa CK',
    topic: 'trees',
    question: 'Khi XÓA một nút trong cây cân bằng AVL có n nút, trường hợp xấu nhất cần thực hiện bao nhiêu phép quay để tái cân bằng?',
    options: [
      'Luôn chỉ đúng 1 phép quay',
      'Tối đa 2 phép quay',
      'O(log n) phép quay (mất cân bằng có thể lan ngược lên tận gốc)',
      'Không cần phép quay nào'
    ],
    answer: 2,
    explanation: 'Khác biệt quan trọng: Khi CHÈN vào AVL chỉ cần tối đa 1 phép xoay đơn hoặc 1 phép xoay kép (O(1) phép quay) là cân bằng xong toàn cây. Nhưng khi XÓA, việc giảm chiều cao 1 nhánh có thể làm mất cân bằng liên tiếp dọc đường lên tới tận gốc → tối đa O(log n) phép quay!'
  },
  {
    id: 'mh-42',
    source: 'Đề Minh họa CK',
    topic: 'trees',
    question: 'Hàm C đệ quy mystery(root) dưới đây tính giá trị gì của cây nhị phân?',
    code: 'int mystery(Node *root) {\n    if (root == NULL) return 0;\n    if (root->left == NULL && root->right == NULL) return 1;\n    return mystery(root->left) + mystery(root->right);\n}',
    options: [
      'Tính chiều cao cây',
      'Đếm tổng số nút của cây',
      'Đếm số nút lá (Leaf nodes)',
      'Tính tổng giá trị các nút'
    ],
    answer: 2,
    explanation: 'Hàm chỉ trả về 1 tại các nút thỏa mãn left == NULL && right == NULL (nút lá) rồi cộng dồn hai nhánh → đếm tổng số nút lá của cây.'
  },
  {
    id: 'mh-43',
    source: 'Đề Minh họa CK',
    topic: 'linear',
    question: 'Cho biểu thức tiền tố (Prefix): - + A * B C / D E. Biểu thức trung tố (Infix) tương ứng là:',
    options: [
      '(A + B) * C - D / E',
      'A + (B * (C - D)) / E',
      '(A + (B * C)) - (D / E)',
      'A + ((B * C) - (D / E))'
    ],
    answer: 2,
    explanation: 'Đọc từ phải sang trái ghép toán tử với 2 toán hạng sau nó:\n• / D E → (D / E)\n• * B C → (B * C)\n• + A (B * C) → (A + (B * C))\n• - (...) (D / E) → (A + (B * C)) - (D / E).'
  },
  {
    id: 'mh-45',
    source: 'Đề Minh họa CK',
    topic: 'linear',
    question: 'Cho Hàng đợi (Queue) được cài đặt bằng 2 Ngăn xếp S1 và S2. Thao tác Enqueue(x) thực hiện Push(S1, x). Để đảm bảo đúng nguyên tắc FIFO, thao tác Dequeue() phải làm gì?',
    options: [
      'Luôn Pop trực tiếp từ S1',
      'Nếu S2 rỗng, Pop toàn bộ S1 đẩy sang S2; sau đó Pop từ S2',
      'Pop từ S2, nếu S2 rỗng thì báo lỗi rỗng ngay lập tức',
      'Chỉ chuyển 1 phần tử đỉnh S1 sang S2 rồi Pop'
    ],
    answer: 1,
    explanation: 'Đổ toàn bộ từ S1 sang S2 sẽ đảo ngược thứ tự LIFO thành FIFO (phần tử vào S1 sớm nhất nay nằm ngay đỉnh S2!). Chỉ cần đổ khi S2 rỗng nên chi phí trung bình (amortized) là O(1).'
  },
  {
    id: 'mh-48',
    source: 'Đề Minh họa CK',
    topic: 'recursion',
    question: 'Cho hàm C in danh sách liên kết bằng đệ quy sau. Nếu DSLK là 1 → 2 → 3 → 4, kết quả in ra màn hình là:',
    code: 'void fun(Node *head) {\n    if (head == NULL) return;\n    fun(head->next);\n    printf("%d ", head->data);\n}',
    options: ['1 2 3 4', '4 3 2 1', '1 3 2 4', '4 1 2 3'],
    answer: 1,
    explanation: 'Lời gọi đệ quy fun(head->next) chạy TRƯỚC lệnh printf → máy đi tới cuối danh sách (4) rồi mới lần lượt in ngược từ Call Stack quay về đầu ⇒ 4 3 2 1.'
  }
];

window.DSA_MCQS = [...window.DSA_MCQ_PART1, ...window.DSA_MCQ_PART2, ...window.DSA_MCQ_PART3];
