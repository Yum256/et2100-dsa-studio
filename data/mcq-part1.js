window.DSA_MCQ_PART1 = [
  {
    id: '241-01',
    source: 'ET2100 2024.1',
    topic: 'linear',
    question: 'Cho một hàng đợi (Queue) có kích thước tối đa N = 6 với các phần tử được thêm theo thứ tự: <11, 22, 33, 44, 55>. Cho biết các phần tử còn lại của hàng đợi sau khi thực hiện thêm (enQueue) lần lượt 66 và 77, sau đó lần lượt lấy ra (deQueue) 3 phần tử.',
    options: ['44, 55, 66', '11, 22, 33, 44', '44, 55, 66, 77', '11, 22, 33'],
    answer: 0,
    explanation: 'Hàng đợi hiện có 5 phần tử, kích thước tối đa N = 6:\n• enQueue(66) → <11, 22, 33, 44, 55, 66> (đầy 6/6).\n• enQueue(77) → BỊ TỪ CHỐI vì hàng đợi đã đầy (Overflow)!\n• deQueue 3 lần theo nguyên tắc FIFO (vào trước ra trước): loại 11, 22, 33.\n→ Còn lại: 44, 55, 66.'
  },
  {
    id: '241-02',
    source: 'ET2100 2024.1',
    topic: 'searching',
    question: 'Cho dãy khóa sau: A = [11, 13, 16, 22, 28, 35, 41, 47, 49]. Hỏi phải so sánh với bao nhiêu phần tử thì tìm thấy phần tử 22 bằng giải thuật tìm kiếm nhị phân?',
    options: ['4', '6', '1', '5'],
    answer: 0,
    explanation: 'Mảng có 9 phần tử (chỉ số 0..8), cần tìm x = 22:\n1. l=0, r=8 → mid = 4 → A[4] = 28 > 22 → r = 3 (1 phép so sánh)\n2. l=0, r=3 → mid = 1 → A[1] = 13 < 22 → l = 2 (2 phép so sánh)\n3. l=2, r=3 → mid = 2 → A[2] = 16 < 22 → l = 3 (3 phép so sánh)\n4. l=3, r=3 → mid = 3 → A[3] = 22 == 22 → Tìm thấy! (4 phép so sánh).'
  },
  {
    id: '241-03',
    source: 'ET2100 2024.1',
    topic: 'trees',
    question: 'Cho cây tổng quát: A(B, C(E(J, K), F), D(G, H, I)). Ký hiệu X(Y, Z, T) nghĩa là nút X có 3 con lần lượt là Y, Z, T. Trật tự duyệt cây theo thứ tự sau (Post-order) là:',
    options: ['B J K E F C G H I D A', 'B J K F C E G H I D A', 'B J K I E C G H F D A', 'B J K E F C H I D A G'],
    answer: 0,
    explanation: 'Duyệt thứ tự sau (Post-order) của cây tổng quát: duyệt xong toàn bộ các cây con từ trái sang phải rồi mới thăm gốc.\n• Con 1 của A: B → [B]\n• Con 2 của A: C có con E(J, K) và F → E cho [J, K, E], F cho [F], rồi C → [J, K, E, F, C]\n• Con 3 của A: D(G, H, I) → [G, H, I, D]\n• Cuối cùng thăm gốc A → B J K E F C G H I D A.'
  },
  {
    id: '241-04',
    source: 'ET2100 2024.1',
    topic: 'recursion',
    question: 'Cho hàm C dưới đây, hãy tính giá trị của func(10):',
    code: 'int func(int n) {\n    return (n <= 2) ? 1 : func(n / 2) + func(n / 3);\n}',
    options: ['4', '3', '2', '5'],
    answer: 0,
    explanation: 'Phép chia số nguyên trong C lấy phần nguyên:\n• func(10) = func(5) + func(3)\n• func(5) = func(2) + func(1) = 1 + 1 = 2\n• func(3) = func(1) + func(1) = 1 + 1 = 2\n→ func(10) = 2 + 2 = 4.'
  },
  {
    id: '241-05',
    source: 'ET2100 2024.1',
    topic: 'trees',
    question: 'Đưa lần lượt các phần tử của mảng A vào cây nhị phân tìm kiếm (BST):\nint A[] = { 40, 60, 20, 50, 90, 80, 70, 10, 30 };\nCho biết thứ tự các nút được thăm khi duyệt cây theo thứ tự sau (postOrder)?',
    options: [
      '10, 20, 30, 40, 50, 60, 70, 80, 90',
      '10, 30, 20, 40, 50, 60, 70, 80, 90',
      '10, 30, 20, 70, 80, 90, 50, 60, 40',
      '10, 30, 20, 50, 70, 80, 90, 60, 40'
    ],
    answer: 3,
    explanation: 'Cây BST dựng được:\n• Gốc 40\n• Cây con trái của 40: 20 (trái: 10, phải: 30) → LRN = 10, 30, 20\n• Cây con phải của 40: 60 (trái: 50, phải: 90 → trái 90 là 80 → trái 80 là 70)\n  → LRN(90) = 70, 80, 90 → LRN(60) = 50, 70, 80, 90, 60\n• Ghép lại (Trái - Phải - Gốc): 10, 30, 20, 50, 70, 80, 90, 60, 40.'
  },
  {
    id: '241-06',
    source: 'ET2100 2024.1',
    topic: 'trees',
    question: 'Cho đoạn chương trình C thao tác trên cây BST dưới đây. Kết quả in ra màn hình là gì?',
    code: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int key; struct Node *LP, *RP; } Node;\n\nvoid insertT(Node **root, int x) {\n    if (*root == NULL) {\n        Node *Q = (Node*)malloc(sizeof(Node));\n        Q->key = x; Q->LP = Q->RP = NULL; *root = Q;\n    } else if (x < (*root)->key) insertT(&((*root)->LP), x);\n    else if (x > (*root)->key) insertT(&((*root)->RP), x);\n}\n\nvoid hienThi(Node *root) {\n    if (root == NULL) return;\n    printf("%d ", root->key);  // Duyet truoc (NLR)\n    hienThi(root->LP); hienThi(root->RP);\n}\n\nvoid DelNode(Node **P) {\n    Node *Q, *R;\n    if ((*P)->LP == NULL) { Q = *P; *P = (*P)->RP; }\n    else if ((*P)->RP == NULL) { Q = *P; *P = (*P)->LP; }\n    else {\n        Q = (*P)->RP;\n        if (Q->LP == NULL) { (*P)->key = Q->key; (*P)->RP = Q->RP; }\n        else {\n            do { R = Q; Q = Q->LP; } while (Q->LP != NULL);\n            (*P)->key = Q->key; R->LP = Q->RP;\n        }\n    }\n    free(Q);\n}\n\nvoid DeleteT(Node **Root, int x) {\n    if (*Root != NULL) {\n        if (x < (*Root)->key) DeleteT(&((*Root)->LP), x);\n        else if (x > (*Root)->key) DeleteT(&((*Root)->RP), x);\n        else DelNode(Root);\n    }\n}\n\nint main() {\n    Node *T = NULL;\n    int a[] = { 56, 99, 23, 48, 34, 11, 65, 19, 4 };\n    for (int i = 0; i < 9; i++) insertT(&T, a[i]);\n    DeleteT(&T, 23);\n    hienThi(T);\n    return 0;\n}',
    options: [
      '56, 19, 99, 11, 48, 65, 4, 34',
      '56, 19, 11, 4, 48, 34, 99, 65',
      '56, 34, 11, 4, 19, 48, 99, 65',
      '56, 34, 99, 11, 48, 65, 4, 19'
    ],
    answer: 2,
    explanation: '1. Dựng BST từ {56, 99, 23, 48, 34, 11, 65, 19, 4}:\n   • Gốc 56; Trái: 23 (L: 11 [L:4, R:19], R: 48 [L:34]); Phải: 99 (L: 65).\n2. DeleteT(&T, 23): Nút 23 có đủ 2 con. Hàm DelNode tìm nút trái nhất của cây con phải (48 → 34), gán 34 thay cho 23 rồi xóa 34.\n3. Hàm hienThi duyệt theo thứ tự trước (N-L-R):\n   56 → 34 → 11 → 4 → 19 → 48 → 99 → 65.'
  },
  {
    id: '241-07',
    source: 'ET2100 2024.1',
    topic: 'graphs',
    question: 'Cho đồ thị vô hướng lưu bởi ma trận trọng số dưới đây. Cho biết thứ tự các cặp đỉnh của cây khung nhỏ nhất được xây dựng bằng thuật toán Kruskal?',
    visualHtml: '<table class="dsa-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody><tr><th>A</th><td>-</td><td>3</td><td>-</td><td>4</td><td>-</td><td>-</td></tr><tr><th>B</th><td>3</td><td>-</td><td>6</td><td>4</td><td>7</td><td>5</td></tr><tr><th>C</th><td>-</td><td>6</td><td>-</td><td>-</td><td>-</td><td>7</td></tr><tr><th>D</th><td>4</td><td>4</td><td>-</td><td>-</td><td>4</td><td>-</td></tr><tr><th>E</th><td>-</td><td>7</td><td>-</td><td>4</td><td>-</td><td>8</td></tr><tr><th>F</th><td>-</td><td>5</td><td>7</td><td>-</td><td>8</td><td>-</td></tr></tbody></table>',
    options: [
      'AB, AD, DB, BC, BF',
      'AB, AD, BF, DE, BC',
      'AB, AD, DE, BF, BC',
      'AB, AD, BD, DE, BF'
    ],
    answer: 2,
    explanation: 'Sắp xếp các cạnh theo trọng số tăng dần:\n1. AB (3) → Chọn\n2. AD (4) → Chọn\n3. BD (4) → Tạo chu trình A-B-D → BỎ\n4. DE (4) → Chọn\n5. BF (5) → Chọn\n6. BC (6) → Chọn (đủ 5 cạnh cho 6 đỉnh, dừng!).\n→ Thứ tự: AB, AD, DE, BF, BC.'
  },
  {
    id: '241-08',
    source: 'ET2100 2024.1',
    topic: 'trees',
    question: 'Đưa lần lượt các phần tử của mảng A vào cây cân bằng AVL:\nint A[] = { 40, 60, 20, 50, 80, 90, 70, 10, 30 };\nCho biết thứ tự các nút được thăm khi duyệt cây theo thứ tự trước (preOrder)?',
    options: [
      '40, 20, 10, 30, 60, 50, 80, 70, 90',
      '10, 20, 30, 40, 50, 60, 70, 80, 90',
      '10, 30, 20, 50, 40, 70, 90, 80, 60',
      '60, 40, 20, 10, 30, 50, 80, 70, 90'
    ],
    answer: 3,
    explanation: '• Chèn 40, 60, 20, 50, 80: cây cân bằng (40 có L:20, R:60[50,80]).\n• Chèn 90 (phải của 80): nút 40 mất cân bằng dạng RR (BF = 1 - 3 = -2) → Xoay trái tại 40!\n  Gốc mới = 60; L = 40[20, 50]; R = 80[R:90].\n• Chèn tiếp 70 (trái của 80), 10 (trái của 20), 30 (phải của 20): cây vẫn hoàn toàn cân bằng!\n• Duyệt Pre-order (NLR): 60, 40, 20, 10, 30, 50, 80, 70, 90.'
  },
  {
    id: '241-09',
    source: 'ET2100 2024.1',
    topic: 'storage',
    question: 'Cho biết kết quả hiển thị trên màn hình khi thực hiện đoạn code C sau:',
    code: '#include <stdio.h>\n#define MAX_SIZE 100\ntypedef struct { int elements[MAX_SIZE]; int size; } ArrayList;\nvoid initializeArrayList(ArrayList *list) { list->size = 0; }\n\nvoid func1(ArrayList *list, int index, int element) {\n    if (list->size == MAX_SIZE || index < 0 || index > list->size) return;\n    for (int i = list->size; i > index; i--)\n        list->elements[i] = list->elements[i - 1];\n    list->elements[index] = element;\n    list->size++;\n}\nvoid func2(ArrayList *list, int index) {\n    if (index < 0 || index >= list->size) return;\n    for (int i = index; i < list->size - 1; i++)\n        list->elements[i] = list->elements[i + 1];\n    list->size--;\n}\nvoid display(ArrayList *list) {\n    for (int i = 0; i < list->size; i++) printf("%d, ", list->elements[i]);\n}\nint main() {\n    ArrayList list; initializeArrayList(&list);\n    func1(&list, 0, 11); func1(&list, 1, 22);\n    func1(&list, 2, 33); func1(&list, 1, 44);\n    func1(&list, 2, 55); func2(&list, 1);\n    display(&list);\n    return 0;\n}',
    options: ['22, 33, 44, 55', '11, 55, 22, 33', '11, 33, 44, 55', '11, 22, 33, 44'],
    answer: 1,
    explanation: 'func1 là chèn tại vị trí index; func2 là xóa tại vị trí index:\n• func1(0,11) → [11]\n• func1(1,22) → [11, 22]\n• func1(2,33) → [11, 22, 33]\n• func1(1,44) → [11, 44, 22, 33]\n• func1(2,55) → [11, 44, 55, 22, 33]\n• func2(1) xóa phần tử index 1 (44) → [11, 55, 22, 33].'
  },
  {
    id: '241-10',
    source: 'ET2100 2024.1',
    topic: 'graphs',
    question: 'Cho đồ thị vô hướng lưu bởi ma trận trọng số dưới đây. Cho biết thứ tự các đỉnh lần lượt được chọn cố định trên đường đi ngắn nhất từ đỉnh A tới tất cả các đỉnh còn lại bằng Dijkstra?',
    visualHtml: '<table class="dsa-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody><tr><th>A</th><td>-</td><td>3</td><td>-</td><td>4</td><td>-</td><td>-</td></tr><tr><th>B</th><td>3</td><td>-</td><td>6</td><td>4</td><td>7</td><td>5</td></tr><tr><th>C</th><td>-</td><td>6</td><td>-</td><td>-</td><td>-</td><td>7</td></tr><tr><th>D</th><td>4</td><td>4</td><td>-</td><td>-</td><td>4</td><td>-</td></tr><tr><th>E</th><td>-</td><td>7</td><td>-</td><td>4</td><td>-</td><td>8</td></tr><tr><th>F</th><td>-</td><td>5</td><td>7</td><td>-</td><td>8</td><td>-</td></tr></tbody></table>',
    options: [
      'A, B, C, D, E, F',
      'A, B, D, C, E, F',
      'A, B, D, E, F, C',
      'A, B, D, E, C, F'
    ],
    answer: 2,
    explanation: 'Chạy Dijkstra từ A:\n1. Chọn A (d=0) → B=3, D=4.\n2. Chọn B (d=3) → C=9, D=min(4,7)=4, E=10, F=8.\n3. Chọn D (d=4) → E=min(10, 4+4)=8.\n4. Giờ E=8, F=8, C=9 → ưu tiên bảng chữ cái chọn E (d=8), tiếp chọn F (d=8).\n5. Cuối cùng chọn C (d=9).\n→ Thứ tự: A, B, D, E, F, C.'
  },
  {
    id: '241-11',
    source: 'ET2100 2024.1',
    topic: 'linear',
    question: 'Cho biểu thức toán học: 6*x + (3*y - 2/z)*4. Biểu thức này được biểu diễn dưới dạng cây nhị phân có gốc là +. Ký pháp hậu tố (Postfix) của biểu thức trên là:',
    options: [
      '6 x * 3 y * 2 z / - 4 + *',
      '6 x * 3 y / 2 z * 4 - * +',
      '6 x * 3 y * 2 z / - 4 * +',
      '6 x 3 y * * 2 z / - 4 * +'
    ],
    answer: 2,
    explanation: 'Chuyển từng cụm con sang Hậu tố (trái - phải - toán tử):\n• 6*x → 6 x *\n• 3*y - 2/z → 3 y * 2 z / -\n• (3*y - 2/z)*4 → 3 y * 2 z / - 4 *\n• Phép cộng ngoài cùng: 6 x * 3 y * 2 z / - 4 * +.'
  },
  {
    id: '241-12',
    source: 'ET2100 2024.1',
    topic: 'graphs',
    question: 'Đồ thị có hướng được lưu trữ trong ma trận kề dưới đây. Cho biết thứ tự các nút khi duyệt theo chiều sâu (DFS), bắt đầu từ nút A:',
    visualHtml: '<table class="dsa-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody><tr><th>A</th><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><th>B</th><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><th>C</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><th>D</th><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><th>E</th><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><th>F</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></tbody></table>',
    options: [
      'A, B, C, F, D, E hoặc A, E, F, B, C, D',
      'A, B, C, F, E, D hoặc A, E, F, D, B, C',
      'A, E, D, B, C, F hoặc A, B, C, F, D, E',
      'A, B, E, C, F, D'
    ],
    answer: 1,
    explanation: 'Các cung ra: A→{B,E}, B→{C,E,F}, C→{F}, D→{A}, E→{D,F}, F→∅.\n• Nếu ưu tiên thứ tự chữ cái (B trước E): A → B → C → F (hết đường, quay về B) → E → D ⇒ A, B, C, F, E, D.\n• Nếu chọn nhánh ngược (E trước B, F trước D): A → E → F (quay về E) → D (A đã thăm, quay về A) → B → C ⇒ A, E, F, D, B, C.'
  },
  {
    id: '241-13',
    source: 'ET2100 2024.1',
    topic: 'storage',
    question: 'Cho một con trỏ trỏ tới một nút X trong một danh sách liên kết đơn. Chỉ cho con trỏ đó, không cho con trỏ tới nút đầu (head), có thể xóa nút X khỏi danh sách liên kết đã cho không?',
    options: [
      'Có thể, nếu X không phải là nút đầu tiên',
      'Có thể, nếu X không phải là nút cuối',
      'Có thể, nếu kích thước của danh sách liên kết là số chẵn',
      'Có thể, nếu kích thước của danh sách liên kết là số lẻ'
    ],
    answer: 1,
    explanation: 'Kỹ thuật kinh điển: chép dữ liệu của nút kế sau vào X (X->data = X->next->data), sau đó nối X->next = X->next->next và giải phóng nút kế sau. Cách này thực hiện được trong O(1) miễn là X->next != NULL (tức X KHÔNG phải nút cuối!).'
  },
  {
    id: '241-14',
    source: 'ET2100 2024.1',
    topic: 'storage',
    question: 'Cho mảng char a[] = {1, 2, 3, 4, 5, 6}; Biết địa chỉ &a[4] = 0x1118. Hãy cho biết địa chỉ của phần tử a[1] bằng bao nhiêu?',
    options: ['0x1112', '0x1113', '0x1114', '0x1115'],
    answer: 3,
    explanation: 'Kiểu char chiếm sizeof(char) = 1 byte.\n&a[1] = &a[4] - (4 - 1) × 1 = 0x1118 - 3 = 0x1115.'
  },
  {
    id: '241-15',
    source: 'ET2100 2024.1',
    topic: 'sorting',
    question: 'Cho biết trạng thái của mảng A sau khi thực hiện giải thuật phân đoạn (Partition — chốt đầu) lần đầu tiên:\nint A[] = { 55, 66, 11, 77, 22, 99, 88 };',
    options: [
      '11, 22, 55, 66, 77, 88, 99',
      '11, 22, 55, 77, 66, 99, 88',
      '55, 22, 11, 77, 66, 99, 88',
      '22, 11, 55, 77, 66, 99, 88'
    ],
    answer: 1,
    explanation: 'Quy ước Partition chuẩn ET2100 (chọn chốt đầu pivot = 55):\n• i tìm từ trái sang > 55 → gặp 66 (idx 1); j tìm từ phải sang <= 55 → gặp 22 (idx 4).\n  Đổi 66 ↔ 22 ⇒ {55, 22, 11, 77, 66, 99, 88}.\n• Tiếp tục: i tìm > 55 → gặp 77 (idx 3); j tìm <= 55 → gặp 11 (idx 2).\n• Lúc này i > j → đổi chỗ chốt 55 với A[j] = 11:\n  ⇒ {11, 22, 55, 77, 66, 99, 88}.'
  },
  {
    id: '241-16',
    source: 'ET2100 2024.1',
    topic: 'sorting',
    question: 'Cho biết trạng thái của mảng A sau khi thực hiện bước lặp thứ nhất của thuật toán sắp xếp nổi bọt (Bubble Sort — đẩy phần tử nhỏ về đầu từ phải sang trái):\nint A[] = { 95, 65, 15, 45, 35, 25 };',
    options: [
      '15, 95, 65, 25, 45, 35',
      '95, 65, 15, 25, 45, 35',
      '15, 95, 65, 45, 35, 25',
      '95, 65, 15, 45, 25, 35'
    ],
    answer: 0,
    explanation: 'Quét các cặp kề nhau từ phải sang trái (j từ 5 về 1):\n• (35, 25) đổi → {95, 65, 15, 45, 25, 35}\n• (45, 25) đổi → {95, 65, 15, 25, 45, 35}\n• (15, 25) giữ nguyên\n• (65, 15) đổi → {95, 15, 65, 25, 45, 35}\n• (95, 15) đổi → {15, 95, 65, 25, 45, 35}.'
  },
  {
    id: '241-17',
    source: 'ET2100 2024.1',
    topic: 'storage',
    question: 'Trong danh sách liên kết kép (Doubly Linked List), độ phức tạp để xóa một phần tử từ giữa danh sách khi đã biết con trỏ tới phần tử đó là:',
    options: ['O(n)', 'O(1)', 'O(n²)', 'O(log n)'],
    answer: 1,
    explanation: 'Nhờ có cả con trỏ prev và next, ta cập nhật thẳng p->prev->next = p->next và p->next->prev = p->prev rồi free(p) mà không cần duyệt từ đầu → O(1).'
  },
  {
    id: '241-18',
    source: 'ET2100 2024.1',
    topic: 'heap',
    question: 'Cho mảng sau: int A[] = { 95, 35, 15, 45, 65, 25 }; Cho biết trạng thái của mảng A sau khi thực hiện vun đống ban đầu (Max-Heap)?',
    options: [
      '95, 65, 45, 35, 25, 15',
      '95, 35, 25, 45, 65, 15',
      '95, 65, 25, 45, 35, 15',
      '15, 25, 35, 45, 65, 95'
    ],
    answer: 2,
    explanation: 'Đánh số 1..6: [95, 35, 15, 45, 65, 25]. Vun từ nút nhánh lớn nhất i = ⌊6/2⌋ = 3 về 1:\n• i = 3 (15, con trái A[6]=25): đổi 15 ↔ 25 ⇒ [95, 35, 25, 45, 65, 15]\n• i = 2 (35, con 45 & 65): đổi 35 ↔ 65 ⇒ [95, 65, 25, 45, 35, 15]\n• i = 1 (95, con 65 & 25): đã thỏa Max-Heap.\n→ Kết quả: 95, 65, 25, 45, 35, 15.'
  },
  {
    id: '241-19',
    source: 'ET2100 2024.1',
    topic: 'linear',
    question: 'Cho một ngăn xếp (Stack) có kích thước N = 6, với các phần tử được thêm theo thứ tự: <11, 22, 33, 44, 55>. Cho biết các phần tử còn lại sau khi Push lần lượt 66, 77 rồi Pop 3 phần tử?',
    options: ['11, 22, 33, 44', '44, 55, 66, 77', '44, 55, 66', '11, 22, 33'],
    answer: 3,
    explanation: '• Stack hiện có 5 phần tử, tối đa N = 6.\n• Push(66) → <11, 22, 33, 44, 55, 66> (đầy!).\n• Push(77) → BỊ TỪ CHỐI vì tràn Stack.\n• Pop 3 lần theo LIFO (vào sau ra trước): lấy ra 66, 55, 44.\n→ Còn lại: 11, 22, 33.'
  },
  {
    id: '241-20',
    source: 'ET2100 2024.1',
    topic: 'sorting',
    question: 'Cho biết trạng thái của mảng A sau khi thực hiện bước lặp thứ hai của thuật toán sắp xếp Chọn (Selection Sort):\nint A[] = { 95, 65, 15, 45, 35, 25 };',
    options: [
      '15, 25, 95, 45, 35, 65',
      '15, 95, 65, 45, 35, 25',
      '15, 25, 35, 45, 65, 95',
      '15, 65, 95, 45, 35, 25'
    ],
    answer: 0,
    explanation: '• Bước 1: Min đoạn [0..5] là 15 (idx 2), đổi với A[0]=95 ⇒ {15, 65, 95, 45, 35, 25}.\n• Bước 2: Min đoạn [1..5] là 25 (idx 5), đổi với A[1]=65 ⇒ {15, 25, 95, 45, 35, 65}.'
  },
  {
    id: '241-21',
    source: 'ET2100 2024.1',
    topic: 'graphs',
    question: 'Đồ thị nào sau đây là một ví dụ điển hình của đồ thị có hướng?',
    options: [
      'Cây gia đình',
      'Mạng lưới điện',
      'Mạng xã hội kết bạn 2 chiều',
      'Hệ thống giao thông trong thành phố'
    ],
    answer: 3,
    explanation: 'Hệ thống giao thông trong thành phố có các tuyến đường 1 chiều và 2 chiều quy định rõ chiều di chuyển từ giao lộ A sang B — là ví dụ điển hình của đồ thị có hướng.'
  },
  {
    id: '241-22',
    source: 'ET2100 2024.1',
    topic: 'storage',
    question: 'Cho đoạn code C sau. Sau khi chèn lần lượt vào ĐẦU danh sách các phần tử [1, 6, 3, 7], rồi gọi hàm func(head), thứ tự duyệt từ đầu đến cuối danh sách là gì?',
    code: 'struct Node { int data; struct Node *next; };\n\nstruct Node* func(struct Node *head) {\n    struct Node *prev = NULL, *current = head, *next = NULL;\n    while (current != NULL) {\n        next = current->next;\n        current->next = prev;\n        prev = current;\n        current = next;\n    }\n    return prev;\n}',
    options: ['7 1 3 6', '1 6 3 7', '7 3 6 1', '3 7 1 6'],
    answer: 1,
    explanation: '1. Chèn lần lượt [1, 6, 3, 7] vào ĐẦU danh sách tạo ra: 7 → 3 → 6 → 1 → NULL.\n2. Hàm func là thuật toán ĐẢO NGƯỢC danh sách liên kết đơn.\n3. Sau khi đảo ngược 7 → 3 → 6 → 1, ta thu được: 1 → 6 → 3 → 7.'
  },
  {
    id: '241-23',
    source: 'ET2100 2024.1',
    topic: 'graphs',
    question: 'Khi sử dụng danh sách kề (Adjacency List) để lưu trữ đồ thị G = (V, E), độ phức tạp xấu nhất để kiểm tra xem có cạnh nối giữa hai đỉnh u và v là:',
    options: ['O(log V)', 'O(V)', 'O(1)', 'O(E)'],
    answer: 1,
    explanation: 'Ta phải duyệt danh sách các đỉnh kề của u để xem có chứa v hay không. Một đỉnh có tối đa V - 1 đỉnh kề nên độ phức tạp xấu nhất là O(V) (cụ thể là O(deg(u))).'
  },
  {
    id: '241-24',
    source: 'ET2100 2024.1',
    topic: 'searching',
    question: 'Khi nào thuật toán tìm kiếm nhị phân không hiệu quả hơn so với tìm kiếm tuần tự (linear search)?',
    options: [
      'Khi mảng có số lượng phần tử rất ít',
      'Khi mảng đã được sắp xếp và rất lớn',
      'Khi số lượng phần tử trong mảng là rất lớn',
      'Tất cả đều sai'
    ],
    answer: 0,
    explanation: 'Khi n rất nhỏ, chi phí tính chỉ số mid và chia nhánh không tạo ưu thế đáng kể (thậm chí chậm hơn nếu phải sắp xếp trước). Ngoài ra tìm kiếm nhị phân còn KHÔNG dùng được nếu mảng chưa sắp xếp.'
  },
  {
    id: '241-25',
    source: 'ET2100 2024.1',
    topic: 'sorting',
    question: 'Cho biết trạng thái của mảng A sau khi thực hiện bước lặp thứ nhất (i = 1) của thuật toán sắp xếp Chèn (Insertion Sort):\nint A[] = { 95, 65, 15, 45, 35, 25 };',
    options: [
      '15, 95, 65, 45, 35, 25',
      '15, 65, 95, 45, 35, 25',
      '65, 95, 15, 45, 35, 25',
      '15, 25, 35, 45, 65, 95'
    ],
    answer: 2,
    explanation: 'Ở bước lặp đầu tiên (i = 1), key = A[1] = 65 được chèn vào đoạn đã sắp [95]. Vì 95 > 65 nên dịch 95 sang phải và đặt 65 vào đầu ⇒ {65, 95, 15, 45, 35, 25}.'
  },
  {
    id: '241-26',
    source: 'ET2100 2024.1',
    topic: 'trees',
    question: 'Thực hiện chèn lần lượt các phần tử [6, 1, 2, 5, 7, 9, 3] vào cây nhị phân hoàn chỉnh (theo từng mức từ trái sang phải) rồi duyệt theo thứ tự giữa (In-order). Trật tự thăm các nút sẽ là:',
    options: ['5 1 7 9 6 2 3', '5 1 7 6 9 2 3', '1 5 7 6 2 9 3', '5 1 7 6 2 9 3'],
    answer: 1,
    explanation: 'Cây nhị phân hoàn chỉnh:\n• Gốc: 6\n• Con trái của 6 là 1 (trái: 5, phải: 7) → LNR = 5, 1, 7\n• Con phải của 6 là 2 (trái: 9, phải: 3) → LNR = 9, 2, 3\n→ Toàn cây (Trái - Gốc - Phải): 5 1 7 6 9 2 3.'
  },
  {
    id: '241-27',
    source: 'ET2100 2024.1',
    topic: 'storage',
    question: 'Cho biết kết quả in ra màn hình khi thực hiện đoạn chương trình C thao tác DSLK đơn sau:',
    code: '#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node { int info; struct Node *next; } Node;\n\nvoid insertList(Node **H, int K) {\n    Node *newNode = (Node*)malloc(sizeof(Node));\n    newNode->info = K;\n    newNode->next = *H;\n    *H = newNode;\n}\nvoid deleteList(Node **H) {\n    if (*H == NULL) return;\n    if ((*H)->next == NULL) { free(*H); *H = NULL; return; }\n    Node *ptr = *H;\n    while (ptr->next->next != NULL) ptr = ptr->next;\n    free(ptr->next);\n    ptr->next = NULL;\n}\nvoid displayList(Node *head) {\n    for (Node *t = head; t != NULL; t = t->next) printf("%d->", t->info);\n    printf("NULL");\n}\nint main() {\n    Node *h = NULL;\n    insertList(&h, 11); insertList(&h, 22); insertList(&h, 33);\n    insertList(&h, 44); insertList(&h, 55);\n    deleteList(&h);\n    displayList(h);\n    return 0;\n}',
    options: [
      '22->33->44->55->NULL',
      '11->22->33->44->NULL',
      '55->44->33->22->NULL',
      '44->33->22->11->NULL'
    ],
    answer: 2,
    explanation: '• insertList chèn vào ĐẦU danh sách → sau 5 lần chèn ta có: 55->44->33->22->11->NULL.\n• deleteList duyệt đến nút áp chót (22) và xóa nút CUỐI (11).\n→ Kết quả: 55->44->33->22->NULL.'
  },
  {
    id: '241-28',
    source: 'ET2100 2024.1',
    topic: 'graphs',
    question: 'Cho đồ thị có hướng lưu trong ma trận kề dưới đây. Cho biết thứ tự các nút khi duyệt theo chiều rộng (BFS), bắt đầu từ nút A (ưu tiên chữ cái):',
    visualHtml: '<table class="dsa-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead><tbody><tr><th>A</th><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><th>B</th><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><th>C</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><th>D</th><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><th>E</th><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><th>F</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></tbody></table>',
    options: [
      'A, B, E, D, C, F',
      'A, B, E, C, F, D',
      'A, B, C, F, E, D',
      'A, B, E, C, D, F'
    ],
    answer: 1,
    explanation: 'Dùng Queue:\n• Thăm A → đưa kề {B, E} vào Queue: [B, E]\n• Lấy B → kề là {C, E, F}, E đã thăm → đưa C, F vào Queue: [E, C, F]\n• Lấy E → kề là {D, F}, F đã thăm → đưa D vào Queue: [C, F, D]\n• Lần lượt lấy C, F, D.\n→ Thứ tự BFS: A, B, E, C, F, D.'
  },
  {
    id: '241-29',
    source: 'ET2100 2024.1',
    topic: 'complexity',
    question: 'Cho biết độ phức tạp tính toán của đoạn code C sau:',
    code: 'for (int i = N; i > 1; i /= 3) {\n    // lenh O(1)\n}',
    options: ['O(N/3)', 'O(N)', 'O(N log N)', 'O(log N)'],
    answer: 3,
    explanation: 'Biến i giảm đi 3 lần sau mỗi bước lặp (i = N, N/3, N/9, ..., 1). Số vòng lặp k thỏa N / 3^k = 1 ⇒ k = log₃(N) ⇒ O(log N).'
  },
  {
    id: '241-30',
    source: 'ET2100 2024.1',
    topic: 'storage',
    question: 'Nếu sử dụng một cấu trúc mảng (lưu trữ tuần tự) gồm n phần tử, thực hiện chèn một phần tử vào một vị trí bất kỳ thì độ phức tạp xấu nhất là:',
    options: ['O(log n)', 'O(1)', 'O(n²)', 'O(n)'],
    answer: 3,
    explanation: 'Để chèn vào vị trí bất kỳ (xấu nhất là vị trí đầu mảng index 0), ta phải dịch toàn bộ n phần tử sang phải 1 vị trí → O(n).'
  }
];
