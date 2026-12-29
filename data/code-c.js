window.DSA_CODE_C = [
  {
    id: 'c-insertion-sort',
    title: 'Sắp xếp Chèn (Insertion Sort)',
    topic: 'sorting',
    difficulty: 'Cơ bản (Bắt buộc code)',
    source: 'Đề cương mục 6.a',
    description: 'Viết hàm sắp xếp mảng nguyên a[] gồm n phần tử tăng dần bằng thuật toán Sắp xếp Chèn (Insertion Sort).',
    signature: 'void insertionSort(int a[], int n) {\n    // Viet code C cua ban o day\n    \n}',
    hint: 'Vòng ngoài i chạy từ 1 đến n-1. Lưu key = a[i], đặt j = i - 1. Khi j >= 0 và a[j] > key thì dịch a[j+1] = a[j] rồi giảm j. Cuối cùng đặt a[j+1] = key.',
    pointerTrap: 'Chú ý thứ tự điều kiện trong while: PHẢI kiểm tra (j >= 0) TRƯỚC (a[j] > key) để tránh đọc ngoài biên a[-1] (Undefined Behavior trong C)!',
    blankTemplate: `void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = {{0}};
        int j = i - 1;
        while ({{1}} && {{2}}) {
            a[j + 1] = a[j];
            j--;
        }
        {{3}} = key;
    }
}`,
    blanks: [
      { placeholder: 'lay phan tu can chen', accepted: ['a[i]'] },
      { placeholder: 'dieu kien bien j', accepted: ['j >= 0', 'j > -1'] },
      { placeholder: 'dieu kien dich chuyen', accepted: ['a[j] > key', 'key < a[j]'] },
      { placeholder: 'vi tri dat key', accepted: ['a[j + 1]', 'a[j+1]'] }
    ],
    solution: `void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}
// Do phuc tap: Tot nhat O(n) | TB & Xau nhat O(n^2) | Bo nho O(1) | On dinh`
  },
  {
    id: 'c-selection-sort',
    title: 'Sắp xếp Chọn (Selection Sort)',
    topic: 'sorting',
    difficulty: 'Cơ bản (Bắt buộc code)',
    source: 'Đề cương mục 6.a',
    description: 'Viết hàm sắp xếp mảng nguyên a[] gồm n phần tử tăng dần bằng thuật toán Sắp xếp Chọn (Selection Sort).',
    signature: 'void selectionSort(int a[], int n) {\n    // Viet code C cua ban o day\n    \n}',
    hint: 'Với mỗi i từ 0 đến n - 2, tìm chỉ số minIdx nhỏ nhất trong đoạn [i+1 .. n-1]. Nếu minIdx != i thì đổi chỗ a[i] và a[minIdx].',
    pointerTrap: 'Trong C không có sẵn std::swap() như C++! Khi đi thi phải tự viết 3 dòng hoán đổi với biến tạm int tmp hoặc viết hàm void swap(int *x, int *y).',
    blankTemplate: `void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = {{0}};
        for (int j = {{1}}; j < n; j++) {
            if ({{2}}) {
                minIdx = j;
            }
        }
        if (minIdx != i) {
            int tmp = a[i];
            a[i] = {{3}};
            a[minIdx] = tmp;
        }
    }
}`,
    blanks: [
      { placeholder: 'gia su min tai i', accepted: ['i'] },
      { placeholder: 'j bat dau tu dau?', accepted: ['i + 1', 'i+1'] },
      { placeholder: 'so sanh cap nhat min', accepted: ['a[j] < a[minIdx]', 'a[minIdx] > a[j]'] },
      { placeholder: 'gan phan tu nho nhat', accepted: ['a[minIdx]'] }
    ],
    solution: `void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx != i) {
            int tmp = a[i];
            a[i] = a[minIdx];
            a[minIdx] = tmp;
        }
    }
}
// Do phuc tap: Moi truong hop O(n^2) | Bo nho O(1) | Khong on dinh`
  },
  {
    id: 'c-bubble-improved',
    title: 'Sắp xếp Nổi bọt & Nổi bọt cải tiến (Cờ swapped)',
    topic: 'sorting',
    difficulty: 'Cơ bản (Bắt buộc code)',
    source: 'Đề cương mục 6.a',
    description: 'Viết hàm sắp xếp nổi bọt cải tiến bằng C (dùng biến cờ int swapped để dừng sớm khi mảng đã có thứ tự, giảm trường hợp tốt nhất xuống O(n)).',
    signature: 'void improvedBubbleSort(int a[], int n) {\n    // Viet code C cua ban o day\n    \n}',
    hint: 'Đầu mỗi vòng lặp ngoài đặt swapped = 0. Trong vòng trong nếu a[j] > a[j+1] thì hoán đổi và bật swapped = 1. Hết vòng trong nếu !swapped thì break.',
    pointerTrap: 'Trong C chuẩn C89/C99 không mặc định có kiểu bool nếu không #include <stdbool.h>. Dùng int swapped = 0; / swapped = 1; là an toàn tuyệt đối mọi trình biên dịch C!',
    blankTemplate: `void improvedBubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = {{0}};
        for (int j = 0; j < {{1}}; j++) {
            if (a[j] > a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
                {{2}};
            }
        }
        if ({{3}}) break;
    }
}`,
    blanks: [
      { placeholder: 'khoi tao co', accepted: ['0'] },
      { placeholder: 'can tren cua j', accepted: ['n - 1 - i', 'n - i - 1', 'n-1-i', 'n-i-1'] },
      { placeholder: 'danh dau co doi cho', accepted: ['swapped = 1', 'swapped=1'] },
      { placeholder: 'dieu kien dung som', accepted: ['!swapped', 'swapped == 0', '0 == swapped'] }
    ],
    solution: `void improvedBubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
                swapped = 1;
            }
        }
        if (!swapped) break; // Khong co doi cho -> da sap xep
    }
}
// Tot nhat O(n) | TB & Xau nhat O(n^2) | On dinh`
  },
  {
    id: 'c-partition-quicksort',
    title: 'Hàm Phân đoạn (Chốt đầu kiểu ET2100) & QuickSort',
    topic: 'sorting',
    difficulty: 'Trung bình',
    source: 'Đề cương mục 6.b + Đề 2020.2 / 2024.1',
    description: 'Cài đặt hàm partition chọn phần tử đầu làm chốt (đúng quy ước bài thi ET2100) và gọi đệ quy quickSort.',
    signature: 'int partition(int a[], int low, int high) {\n    // Chon pivot = a[low]\n}\nvoid quickSort(int a[], int low, int high) {\n    \n}',
    hint: 'pivot = a[low]; i = low + 1; j = high. Lặp khi i <= j: tăng i khi i <= high && a[i] <= pivot; giảm j khi a[j] > pivot; nếu i < j đổi a[i] và a[j]. Ra khỏi vòng lặp đổi a[low] với a[j], trả về j.',
    pointerTrap: 'Phải kiểm tra i <= high trước khi truy cập a[i] để không vượt quá biên phải khi chốt là phần tử lớn nhất đoạn!',
    blankTemplate: `void swapInt(int *x, int *y) { int t = *x; *x = *y; *y = t; }

int partition(int a[], int low, int high) {
    int pivot = {{0}};
    int i = low + 1, j = high;
    while (i <= j) {
        while (i <= high && a[i] <= pivot) {{1}};
        while (a[j] > pivot) {{2}};
        if (i < j) swapInt(&a[i], &a[j]);
    }
    swapInt(&a[low], {{3}});
    return j;
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int p = partition(a, low, high);
        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}`,
    blanks: [
      { placeholder: 'chot dau', accepted: ['a[low]'] },
      { placeholder: 'tang i', accepted: ['i++', '++i', 'i += 1', 'i = i + 1'] },
      { placeholder: 'giam j', accepted: ['j--', '--j', 'j -= 1', 'j = j - 1'] },
      { placeholder: 'doi chot voi a[j]', accepted: ['&a[j]'] }
    ],
    solution: `void swapInt(int *x, int *y) { int t = *x; *x = *y; *y = t; }

int partition(int a[], int low, int high) {
    int pivot = a[low];
    int i = low + 1, j = high;
    while (i <= j) {
        while (i <= high && a[i] <= pivot) i++;
        while (a[j] > pivot) j--;
        if (i < j) swapInt(&a[i], &a[j]);
    }
    swapInt(&a[low], &a[j]);
    return j;
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int p = partition(a, low, high);
        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}`
  },
  {
    id: 'c-binary-search',
    title: 'Tìm kiếm Nhị phân (Binary Search — Vòng lặp)',
    topic: 'searching',
    difficulty: 'Cơ bản',
    source: 'Đề cương mục 7.b',
    description: 'Viết hàm tìm kiếm nhị phân bằng vòng lặp trên mảng tăng dần a[] gồm n phần tử. Trả về chỉ số tìm thấy hoặc -1 nếu không có.',
    signature: 'int binarySearch(int a[], int n, int x) {\n    \n}',
    hint: 'left = 0, right = n - 1. Lặp while (left <= right): mid = left + (right - left) / 2. So sánh a[mid] với x để thu hẹp nửa trái hoặc nửa phải.',
    pointerTrap: 'Điều kiện vòng lặp PHẢI là left <= right (có dấu =), nếu viết left < right sẽ bỏ sót trường hợp mảng con còn 1 phần tử!',
    blankTemplate: `int binarySearch(int a[], int n, int x) {
    int left = 0, right = n - 1;
    while ({{0}}) {
        int mid = left + (right - left) / 2;
        if (a[mid] == x) return {{1}};
        else if (a[mid] < x) {{2}};
        else {{3}};
    }
    return -1;
}`,
    blanks: [
      { placeholder: 'dieu kien lap', accepted: ['left <= right', 'right >= left'] },
      { placeholder: 'tra ve chi so', accepted: ['mid'] },
      { placeholder: 'tim nua phai', accepted: ['left = mid + 1', 'left=mid+1'] },
      { placeholder: 'tim nua trai', accepted: ['right = mid - 1', 'right=mid-1'] }
    ],
    solution: `int binarySearch(int a[], int n, int x) {
    int left = 0, right = n - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (a[mid] == x) return mid;
        else if (a[mid] < x) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
// Thoi gian: O(log n) | Bo nho: O(1)`
  },
  {
    id: 'c-sll-find-insert',
    title: 'DSLK đơn: Tìm kiếm find() & Chèn đầu với Node**',
    topic: 'storage',
    difficulty: 'Cơ bản (Hay thi C)',
    source: 'Đề thi 2015 Câu 2 + Đề cương mục 2.b',
    description: 'Cho cấu trúc Node của DSLK đơn. Viết hàm insertHead(Node **head, int x) dùng malloc() và hàm Node* find(Node *head, int key) trả về con trỏ tới nút mang khóa key (hoặc NULL nếu không thấy).',
    signature: 'typedef struct Node {\n    int data;\n    struct Node *next;\n} Node;\n\nvoid insertHead(Node **head, int x) {\n    \n}\n\nNode* find(Node *head, int key) {\n    \n}',
    hint: 'Trong insertHead: cấp phát malloc, gán p->data = x, nối p->next = *head rồi cập nhật *head = p. Trong find: duyệt con trỏ p từ head tới NULL.',
    pointerTrap: 'CỰC QUAN TRỌNG TRONG C: Nếu viết void insertHead(Node *head, int x) (1 dấu sao *), phép gán head = p chỉ đổi bản sao cục bộ và KHÔNG thay đổi head ngoài hàm main()! Phải dùng Node **head (2 dấu sao).',
    blankTemplate: `void insertHead(Node **head, int x) {
    Node *p = (Node*)malloc(sizeof(Node));
    if (p == NULL) return;
    p->data = x;
    p->next = {{0}};
    {{1}} = p;
}

Node* find(Node *head, int key) {
    Node *p = head;
    while ({{2}}) {
        if (p->data == key) return p;
        p = {{3}};
    }
    return NULL;
}`,
    blanks: [
      { placeholder: 'noi vao dau cu', accepted: ['*head'] },
      { placeholder: 'cap nhat head moi', accepted: ['*head'] },
      { placeholder: 'dieu kien duyet', accepted: ['p != NULL', 'p'] },
      { placeholder: 'nhay sang nut ke', accepted: ['p->next'] }
    ],
    solution: `#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

void insertHead(Node **head, int x) {
    Node *p = (Node*)malloc(sizeof(Node));
    if (p == NULL) return;
    p->data = x;
    p->next = *head;
    *head = p;
}

Node* find(Node *head, int key) {
    Node *p = head;
    while (p != NULL) {
        if (p->data == key) return p;
        p = p->next;
    }
    return NULL;
}`
  },
  {
    id: 'c-sll-reverse',
    title: 'Đảo ngược DSLK đơn (Reverse Linked List)',
    topic: 'storage',
    difficulty: 'Trung bình',
    source: 'ET2100 2024.1 Câu 22',
    description: 'Viết hàm C đảo ngược một danh sách liên kết đơn tại chỗ với thời gian O(n) và bộ nhớ phụ O(1), trả về con trỏ head mới.',
    signature: 'Node* reverseList(Node *head) {\n    \n}',
    hint: 'Dùng 3 con trỏ: prev = NULL, curr = head, next = NULL. Trong mỗi bước: lưu next = curr->next; đảo chiều curr->next = prev; tiến prev = curr; curr = next.',
    pointerTrap: 'Nếu quên lưu next = curr->next TRƯỚC khi gán curr->next = prev, toàn bộ phần đuôi danh sách sẽ bị mất liên kết (memory leak)!',
    blankTemplate: `Node* reverseList(Node *head) {
    Node *prev = NULL, *curr = head, *next = NULL;
    while (curr != NULL) {
        next = {{0}};
        curr->next = {{1}};
        prev = curr;
        curr = {{2}};
    }
    return {{3}};
}`,
    blanks: [
      { placeholder: 'giu lai nut ke', accepted: ['curr->next'] },
      { placeholder: 'dao chieu con tro', accepted: ['prev'] },
      { placeholder: 'tien curr len', accepted: ['next'] },
      { placeholder: 'head moi sau dao', accepted: ['prev'] }
    ],
    solution: `Node* reverseList(Node *head) {
    Node *prev = NULL, *curr = head, *next = NULL;
    while (curr != NULL) {
        next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}
// Thoi gian: O(n) | Bo nho: O(1)`
  },
  {
    id: 'c-dll-delete',
    title: 'Xóa nút p trong DSLK đôi trong O(1)',
    topic: 'storage',
    difficulty: 'Trung bình',
    source: 'Đề cương mục 2.b + 2024.1 Câu 17',
    description: 'Cho DSLK đôi quản lý bởi head và tail. Viết hàm deleteNode(DNode **head, DNode **tail, DNode *p) xóa trực tiếp nút p trong O(1) và giải phóng bộ nhớ bằng free().',
    signature: 'typedef struct DNode {\n    int data;\n    struct DNode *prev, *next;\n} DNode;\n\nvoid deleteNode(DNode **head, DNode **tail, DNode *p) {\n    \n}',
    hint: 'Kiểm tra p == NULL. Nếu p->prev != NULL thì nối p->prev->next = p->next, ngược lại cập nhật *head = p->next. Tương tự cho p->next và *tail. Cuối cùng free(p).',
    pointerTrap: 'Đừng quên 2 trường hợp biên: p là nút đầu (*head) hoặc p là nút cuối (*tail) — lúc đó p->prev hoặc p->next là NULL, nếu truy cập p->prev->next sẽ bị Segmentation Fault!',
    blankTemplate: `void deleteNode(DNode **head, DNode **tail, DNode *p) {
    if (p == NULL) return;
    if (p->prev != NULL) p->prev->next = {{0}};
    else *head = {{1}};

    if (p->next != NULL) p->next->prev = {{2}};
    else *tail = p->prev;

    {{3}};
}`,
    blanks: [
      { placeholder: 'noi vuot qua p', accepted: ['p->next'] },
      { placeholder: 'cap nhat head moi', accepted: ['p->next'] },
      { placeholder: 'cap nhat prev nut sau', accepted: ['p->prev'] },
      { placeholder: 'giai phong bo nho', accepted: ['free(p)'] }
    ],
    solution: `void deleteNode(DNode **head, DNode **tail, DNode *p) {
    if (p == NULL) return;
    if (p->prev != NULL) p->prev->next = p->next;
    else *head = p->next;

    if (p->next != NULL) p->next->prev = p->prev;
    else *tail = p->prev;

    free(p);
}`
  },
  {
    id: 'c-stack-base',
    title: 'Stack mảng 1 chiều & Ứng dụng Đổi cơ số',
    topic: 'linear',
    difficulty: 'Cơ bản',
    source: 'Đề cương mục 3',
    description: 'Cài đặt Stack lưu trữ tuần tự (mảng 1 chiều, top khởi tạo = -1) và viết hàm convertBase(int n, int base) đổi số nguyên dương n từ hệ 10 sang hệ cơ số base (2..16).',
    signature: '#define MAX 100\ntypedef struct { int data[MAX]; int top; } Stack;\nvoid push(Stack *s, int x);\nint pop(Stack *s);\nvoid convertBase(int n, int base);',
    hint: 'push: kiểm tra s->top < MAX - 1 rồi gán s->data[++s->top] = x. Trong convertBase: chia liên tiếp n cho base, push(n % base), n /= base. Cuối cùng pop dần và in ra.',
    pointerTrap: 'Khi truyền Stack vào hàm push/pop trong C, PHẢI truyền con trỏ (Stack *s) và truy cập bằng s->top. Nếu truyền giá trị (Stack s) thì mọi thay đổi trên top sẽ mất sạch!',
    blankTemplate: `void initStack(Stack *s) { s->top = -1; }
int isEmpty(Stack *s) { return s->top == -1; }
int isFull(Stack *s) { return s->top == MAX - 1; }

void push(Stack *s, int x) {
    if (!isFull(s)) s->data[{{0}}] = x;
}
int pop(Stack *s) {
    if (!isEmpty(s)) return s->data[{{1}}];
    return -1;
}
void convertBase(int n, int base) {
    Stack s; initStack(&s);
    if (n == 0) { printf("0"); return; }
    while (n > 0) {
        push(&s, {{2}});
        n /= base;
    }
    char digits[] = "0123456789ABCDEF";
    while ({{3}}) printf("%c", digits[pop(&s)]);
}`,
    blanks: [
      { placeholder: 'tang top truoc khi gan', accepted: ['++s->top', '++(s->top)'] },
      { placeholder: 'lay roi giam top', accepted: ['s->top--', '(s->top)--'] },
      { placeholder: 'so du chia base', accepted: ['n % base', 'n%base'] },
      { placeholder: 'lap khi stack chua rong', accepted: ['!isEmpty(&s)', 'isEmpty(&s) == 0'] }
    ],
    solution: `#include <stdio.h>
#define MAX 100
typedef struct { int data[MAX]; int top; } Stack;

void initStack(Stack *s) { s->top = -1; }
int isEmpty(Stack *s) { return s->top == -1; }
int isFull(Stack *s) { return s->top == MAX - 1; }
void push(Stack *s, int x) { if (!isFull(s)) s->data[++s->top] = x; }
int pop(Stack *s) { return isEmpty(s) ? -1 : s->data[s->top--]; }

void convertBase(int n, int base) {
    Stack s; initStack(&s);
    if (n == 0) { printf("0"); return; }
    while (n > 0) {
        push(&s, n % base);
        n /= base;
    }
    char digits[] = "0123456789ABCDEF";
    while (!isEmpty(&s)) printf("%c", digits[pop(&s)]);
}`
  },
  {
    id: 'c-circular-queue',
    title: 'Hàng đợi vòng (Circular Queue) chống tràn giả',
    topic: 'linear',
    difficulty: 'Trung bình',
    source: 'Đề cương mục 3 + 2025.1 Câu 4',
    description: 'Cài đặt Hàng đợi vòng dùng mảng kích thước MAX kết hợp biến đếm count (lưu được đủ MAX phần tử, không lãng phí ô trống). Viết enQueue và deQueue.',
    signature: '#define MAX 100\ntypedef struct {\n    int data[MAX];\n    int front, rear, count;\n} CircularQueue;',
    hint: 'Khởi tạo front = 0, rear = -1, count = 0. enQueue: rear = (rear + 1) % MAX, gán data[rear] = x, count++. deQueue: lấy val = data[front], front = (front + 1) % MAX, count--.',
    pointerTrap: 'Quên phép chia dư (% MAX) sẽ gây ghi vượt mảng (Buffer Overflow) và mất tính chất quay vòng!',
    blankTemplate: `void initQueue(CircularQueue *q) {
    q->front = 0; q->rear = -1; q->count = 0;
}
int isEmptyQ(CircularQueue *q) { return q->count == 0; }
int isFullQ(CircularQueue *q) { return q->count == MAX; }

void enQueue(CircularQueue *q, int x) {
    if (isFullQ(q)) return;
    q->rear = {{0}};
    q->data[q->rear] = x;
    {{1}};
}
int deQueue(CircularQueue *q) {
    if (isEmptyQ(q)) return -1;
    int val = q->data[q->front];
    q->front = {{2}};
    {{3}};
    return val;
}`,
    blanks: [
      { placeholder: 'quay vong rear', accepted: ['(q->rear + 1) % MAX', '(q->rear+1)%MAX'] },
      { placeholder: 'tang so phan tu', accepted: ['q->count++', '++q->count', 'q->count += 1'] },
      { placeholder: 'quay vong front', accepted: ['(q->front + 1) % MAX', '(q->front+1)%MAX'] },
      { placeholder: 'giam so phan tu', accepted: ['q->count--', '--q->count', 'q->count -= 1'] }
    ],
    solution: `#define MAX 100
typedef struct {
    int data[MAX];
    int front, rear, count;
} CircularQueue;

void initQueue(CircularQueue *q) { q->front = 0; q->rear = -1; q->count = 0; }
int isEmptyQ(CircularQueue *q) { return q->count == 0; }
int isFullQ(CircularQueue *q) { return q->count == MAX; }

void enQueue(CircularQueue *q, int x) {
    if (isFullQ(q)) return;
    q->rear = (q->rear + 1) % MAX;
    q->data[q->rear] = x;
    q->count++;
}

int deQueue(CircularQueue *q) {
    if (isEmptyQ(q)) return -1;
    int val = q->data[q->front];
    q->front = (q->front + 1) % MAX;
    q->count--;
    return val;
}`
  },
  {
    id: 'c-bst-insert-trav',
    title: 'BST: Chèn khóa (insertBST) & Duyệt giữa (inOrder)',
    topic: 'trees',
    difficulty: 'Cơ bản',
    source: 'Đề cương mục 5',
    description: 'Viết hàm C chèn một khóa x vào cây nhị phân tìm kiếm (trả về gốc Node* mới) và hàm duyệt In-order (LNR) để in dãy khóa tăng dần.',
    signature: 'typedef struct TNode {\n    int key;\n    struct TNode *left, *right;\n} TNode;\n\nTNode* insertBST(TNode *root, int x);\nvoid inOrder(TNode *root);',
    hint: 'Nếu root == NULL thì tạo nút mới bằng malloc và return. Nếu x < root->key gán root->left = insertBST(root->left, x); nếu x > root->key gán root->right = insertBST(root->right, x). Cuối cùng return root.',
    pointerTrap: 'Khi viết dạng trả về TNode*, nhớ GÁN LẠI kết quả đệ quy vào root->left hoặc root->right (ví dụ root->left = insertBST(root->left, x);). Nếu gọi mà không gán lại thì nút mới tạo sẽ không nối vào cây!',
    blankTemplate: `TNode* createNode(int x) {
    TNode *p = (TNode*)malloc(sizeof(TNode));
    p->key = x; p->left = p->right = NULL;
    return p;
}
TNode* insertBST(TNode *root, int x) {
    if (root == NULL) return {{0}};
    if (x < root->key) root->left = {{1}};
    else if (x > root->key) root->right = {{2}};
    return root;
}
void inOrder(TNode *root) {
    if (root == NULL) return;
    inOrder(root->left);
    {{3}};
    inOrder(root->right);
}`,
    blanks: [
      { placeholder: 'tao nut moi', accepted: ['createNode(x)'] },
      { placeholder: 'de quy trai', accepted: ['insertBST(root->left, x)', 'insertBST(root->left,x)'] },
      { placeholder: 'de quy phai', accepted: ['insertBST(root->right, x)', 'insertBST(root->right,x)'] },
      { placeholder: 'in gia tri goc', accepted: ['printf("%d ", root->key)', 'printf("%d", root->key)'] }
    ],
    solution: `TNode* createNode(int x) {
    TNode *p = (TNode*)malloc(sizeof(TNode));
    p->key = x; p->left = p->right = NULL;
    return p;
}

TNode* insertBST(TNode *root, int x) {
    if (root == NULL) return createNode(x);
    if (x < root->key) root->left = insertBST(root->left, x);
    else if (x > root->key) root->right = insertBST(root->right, x);
    return root;
}

void inOrder(TNode *root) {
    if (root == NULL) return;
    inOrder(root->left);
    printf("%d ", root->key);
    inOrder(root->right);
}`
  },
  {
    id: 'c-bst-delete',
    title: 'BST: Xóa nút đủ 3 trường hợp (0, 1, 2 con)',
    topic: 'trees',
    difficulty: 'Nâng cao (Rất hay thi)',
    source: 'Đề cương mục 5 + 2024.1 Câu 6',
    description: 'Viết hàm deleteBST(TNode *root, int x) xóa khóa x khỏi BST xử lý đủ 3 trường hợp: nút lá, nút 1 con, và nút 2 con (thay bằng nút trái nhất của cây con phải).',
    signature: 'TNode* deleteBST(TNode *root, int x) {\n    \n}',
    hint: 'Tìm x bằng đệ quy. Khi gặp x: nếu left==NULL giữ right rồi free(root); nếu right==NULL giữ left rồi free(root); nếu đủ 2 con thì tìm succ = nút trái nhất bên root->right, chép root->key = succ->key rồi gọi root->right = deleteBST(root->right, succ->key).',
    pointerTrap: 'Trong TH 1 con, PHẢI lưu con còn lại vào biến tạm (TNode *tmp = root->right;) TRƯỚC KHI gọi free(root), tránh lỗi Use-After-Free!',
    blankTemplate: `TNode* deleteBST(TNode *root, int x) {
    if (root == NULL) return NULL;
    if (x < root->key) root->left = deleteBST(root->left, x);
    else if (x > root->key) root->right = deleteBST(root->right, x);
    else {
        if (root->left == NULL) {
            TNode *tmp = {{0}};
            free(root);
            return tmp;
        }
        if (root->right == NULL) {
            TNode *tmp = root->left;
            free(root);
            return tmp;
        }
        // TH 2 con: tim nut trai nhat cua cay con phai
        TNode *succ = {{1}};
        while ({{2}}) succ = succ->left;
        root->key = succ->key;
        root->right = {{3}};
    }
    return root;
}`,
    blanks: [
      { placeholder: 'giu cay con phai', accepted: ['root->right'] },
      { placeholder: 'bat dau tu con phai', accepted: ['root->right'] },
      { placeholder: 'di tan cung ben trai', accepted: ['succ->left != NULL', 'succ->left'] },
      { placeholder: 'xoa nut the mang', accepted: ['deleteBST(root->right, succ->key)', 'deleteBST(root->right,succ->key)'] }
    ],
    solution: `TNode* deleteBST(TNode *root, int x) {
    if (root == NULL) return NULL;
    if (x < root->key) root->left = deleteBST(root->left, x);
    else if (x > root->key) root->right = deleteBST(root->right, x);
    else {
        if (root->left == NULL) {
            TNode *tmp = root->right;
            free(root);
            return tmp;
        }
        if (root->right == NULL) {
            TNode *tmp = root->left;
            free(root);
            return tmp;
        }
        TNode *succ = root->right;
        while (succ->left != NULL) succ = succ->left;
        root->key = succ->key;
        root->right = deleteBST(root->right, succ->key);
    }
    return root;
}`
  },
  {
    id: 'c-heapify-heapsort',
    title: 'Heap: Vun đống heapify() & buildMaxHeap (0-indexed)',
    topic: 'heap',
    difficulty: 'Trung bình',
    source: 'Đề cương mục 5 & 6.b + 2025.1 Câu 1',
    description: 'Viết hàm heapify(int a[], int n, int i) vun Max-Heap cho mảng C đánh số từ 0..n-1 và hàm buildMaxHeap(int a[], int n) vun từ nút nhánh lớn nhất về gốc.',
    signature: 'void heapify(int a[], int n, int i);\nvoid buildMaxHeap(int a[], int n);',
    hint: 'Với 0-indexed: con trái l = 2*i + 1, con phải r = 2*i + 2. Nút nhánh có chỉ số lớn nhất là n/2 - 1 (chạy ngược về 0).',
    pointerTrap: 'Rất hay nhầm công thức 1-indexed (2i, 2i+1, i=n/2..1) với 0-indexed của mảng C (2i+1, 2i+2, i=n/2-1..0)! Hãy kiểm tra kỹ quy ước chỉ số đề cho.',
    blankTemplate: `void heapify(int a[], int n, int i) {
    int largest = i;
    int l = {{0}};
    int r = {{1}};
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int tmp = a[i]; a[i] = a[largest]; a[largest] = tmp;
        {{2}};
    }
}
void buildMaxHeap(int a[], int n) {
    for (int i = {{3}}; i >= 0; i--)
        heapify(a, n, i);
}`,
    blanks: [
      { placeholder: 'con trai (0-indexed)', accepted: ['2 * i + 1', '2*i+1', '2*i + 1'] },
      { placeholder: 'con phai (0-indexed)', accepted: ['2 * i + 2', '2*i+2', '2*i + 2'] },
      { placeholder: 'vun de quy xuong duoi', accepted: ['heapify(a, n, largest)', 'heapify(a,n,largest)'] },
      { placeholder: 'nut nhanh lon nhat', accepted: ['n / 2 - 1', 'n/2 - 1', 'n/2-1'] }
    ],
    solution: `void heapify(int a[], int n, int i) {
    int largest = i;
    int l = 2 * i + 1;
    int r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int tmp = a[i]; a[i] = a[largest]; a[largest] = tmp;
        heapify(a, n, largest);
    }
}

void buildMaxHeap(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(a, n, i);
}`
  },
  {
    id: 'c-floyd-cycle',
    title: 'Phát hiện chu trình trong DSLK O(n) thời gian, O(1) bộ nhớ',
    topic: 'storage',
    difficulty: 'Nâng cao (Điểm thưởng)',
    source: 'Đề thi 2015 Câu 10',
    description: 'Viết hàm hasCycle(Node *head) trả về 1 nếu DSLK đơn có chu trình, 0 nếu không, dùng thuật toán Rùa và Thỏ (Floyd) chỉ tốn O(1) bộ nhớ phụ.',
    signature: 'int hasCycle(Node *head) {\n    \n}',
    hint: 'Khởi tạo slow = head, fast = head. Lặp khi fast != NULL && fast->next != NULL: slow đi 1 bước, fast đi 2 bước. Nếu slow == fast thì chắc chắn có chu trình → return 1!',
    pointerTrap: 'Trong vòng while PHẢI kiểm tra cả fast != NULL VÀ fast->next != NULL trước khi viết fast = fast->next->next để tránh dereference con trỏ NULL!',
    blankTemplate: `int hasCycle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast != NULL && {{0}}) {
        slow = {{1}};
        fast = {{2}};
        if ({{3}}) return 1;
    }
    return 0;
}`,
    blanks: [
      { placeholder: 'tranh NULL cho buoc 2', accepted: ['fast->next != NULL', 'fast->next'] },
      { placeholder: 'rua di 1 buoc', accepted: ['slow->next'] },
      { placeholder: 'tho di 2 buoc', accepted: ['fast->next->next'] },
      { placeholder: 'rua va tho gap nhau', accepted: ['slow == fast', 'fast == slow'] }
    ],
    solution: `int hasCycle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return 1;
    }
    return 0;
}
// Thoi gian: O(n) | Bo nho phu: O(1) (chi dung 2 con tro)`
  },
  {
    id: 'c-perfect-square',
    title: 'Kiểm tra số chính phương không dùng sqrt() trong O(log n)',
    topic: 'searching',
    difficulty: 'Trung bình',
    source: 'Đề thi 2015 Câu 9',
    description: 'Chỉ dùng cộng, trừ, nhân, chia, so sánh (KHÔNG dùng hàm sqrt()), viết hàm isPerfectSquare(long long n) kiểm tra n nguyên dương có phải số chính phương không với độ phức tạp O(log n).',
    signature: 'int isPerfectSquare(long long n) {\n    \n}',
    hint: 'Dùng Tìm kiếm nhị phân cho q trong đoạn [1 .. n] (hoặc [1 .. n/2 + 1]): tính mid, so sánh mid * mid với n! Nếu mid * mid == n trả về 1.',
    pointerTrap: 'Dùng kiểu long long cho mid và n (hoặc so sánh mid == n / mid khi n lớn) để tránh tràn số nguyên 32-bit int khi tính mid * mid!',
    blankTemplate: `int isPerfectSquare(long long n) {
    if (n < 1) return 0;
    long long left = 1, right = n;
    while (left <= right) {
        long long mid = left + (right - left) / 2;
        long long sq = {{0}};
        if (sq == n) return {{1}};
        else if (sq < n) {{2}};
        else {{3}};
    }
    return 0;
}`,
    blanks: [
      { placeholder: 'binh phuong mid', accepted: ['mid * mid', 'mid*mid'] },
      { placeholder: 'la so chinh phuong', accepted: ['1'] },
      { placeholder: 'tang can duoi', accepted: ['left = mid + 1', 'left=mid+1'] },
      { placeholder: 'giam can tren', accepted: ['right = mid - 1', 'right=mid-1'] }
    ],
    solution: `int isPerfectSquare(long long n) {
    if (n < 1) return 0;
    long long left = 1, right = n;
    while (left <= right) {
        long long mid = left + (right - left) / 2;
        long long sq = mid * mid;
        if (sq == n) return 1;
        else if (sq < n) left = mid + 1;
        else right = mid - 1;
    }
    return 0;
}
// Thoi gian: O(log n) — nhanh hon rat nhieu so voi duyet q tu 1..sqrt(n) O(sqrt(n))!`
  },
  {
    id: 'c-heap-insert',
    title: 'Heap: Chèn phần tử bằng Sift-Up (Max-Heap)',
    topic: 'heap',
    difficulty: 'Trung bình',
    source: 'ET2100 2022.2 Bài 4 & 2023.1 Câu 4',
    description: 'Viết hàm C addMaxHeap(int heap[], int *count, int v) chèn một giá trị v vào mảng Max-Heap (0-indexed) bằng kỹ thuật đẩy ngược lên gốc (Sift-Up).',
    signature: 'void addMaxHeap(int heap[], int *count, int v) {\n    \n}',
    hint: 'Đặt k = (*count)++; gán heap[k] = v. Lặp while (k > 0): tính chỉ số cha parent = (k - 1) / 2. Nếu heap[parent] >= v thì dừng; ngược lại đẩy heap[parent] xuống heap[k], đặt heap[parent] = v và cập nhật k = parent.',
    pointerTrap: 'Trong C muốn tăng biến kích thước đống count ra ngoài hàm phải truyền con trỏ int *count và viết (*count)++ (có ngoặc tròn! Nếu viết *count++ sẽ tăng ĐỊA CHỈ con trỏ thay vì tăng giá trị!).',
    blankTemplate: `void addMaxHeap(int heap[], int *count, int v) {
    int k = (*count)++;
    heap[k] = v;
    while ({{0}}) {
        int parent = {{1}};
        if ({{2}}) break;
        heap[k] = heap[parent];
        heap[parent] = v;
        k = {{3}};
    }
}`,
    blanks: [
      { placeholder: 'chua cham goc 0', accepted: ['k > 0', 'k != 0'] },
      { placeholder: 'chi so nut cha 0-indexed', accepted: ['(k - 1) / 2', '(k-1)/2'] },
      { placeholder: 'dieu kien dung Max-Heap', accepted: ['heap[parent] >= v', 'v <= heap[parent]'] },
      { placeholder: 'di tiep len cha', accepted: ['parent'] }
    ],
    solution: `void addMaxHeap(int heap[], int *count, int v) {
    int k = (*count)++;
    heap[k] = v;
    while (k > 0) {
        int parent = (k - 1) / 2;
        if (heap[parent] >= v) break;
        heap[k] = heap[parent];
        heap[parent] = v;
        k = parent;
    }
}
// Muon thanh Min-Heap chi can doi dieu kien dung thanh: if (heap[parent] <= v) break;`
  },
  {
    id: 'c-swap-pairs-sll',
    title: 'DSLK đơn: Hoán đổi từng cặp nút liền kề bằng đệ quy',
    topic: 'storage',
    difficulty: 'Trung bình',
    source: 'Đề Minh họa CK Câu 20',
    description: 'Viết hàm đệ quy C Node* swapPairs(Node *head) hoán đổi từng cặp nút liền kề của DSLK đơn (VD: 1→2→3→4→5→6 thành 2→1→4→3→6→5) bằng cách nối lại con trỏ.',
    signature: 'Node* swapPairs(Node *head) {\n    \n}',
    hint: 'Base case: nếu head == NULL || head->next == NULL thì return head. Gọi đệ quy remaining = swapPairs(head->next->next). Lưu newHead = head->next, bẻ newHead->next = head, nối head->next = remaining, return newHead.',
    pointerTrap: 'Bắt buộc kiểm tra cả (head == NULL || head->next == NULL) ở điều kiện dừng — nếu thiếu head->next == NULL, danh sách có số phần tử lẻ sẽ bị lỗi truy cập NULL->next!',
    blankTemplate: `Node* swapPairs(Node *head) {
    if (head == NULL || {{0}}) return head;
    Node *remaining = swapPairs({{1}});
    Node *newHead = head->next;
    {{2}} = head;
    head->next = {{3}};
    return newHead;
}`,
    blanks: [
      { placeholder: 'chi con 1 nut', accepted: ['head->next == NULL', '!head->next'] },
      { placeholder: 'phan con lai bo qua 2 nut', accepted: ['head->next->next'] },
      { placeholder: 'dao nut 2 tro ve nut 1', accepted: ['newHead->next', 'head->next->next'] },
      { placeholder: 'noi nut 1 voi phan sau', accepted: ['remaining'] }
    ],
    solution: `Node* swapPairs(Node *head) {
    if (head == NULL || head->next == NULL) return head;
    Node *remaining = swapPairs(head->next->next);
    Node *newHead = head->next;
    newHead->next = head;
    head->next = remaining;
    return newHead;
}
// Thoi gian: O(n) | Bo nho Stack: O(n)`
  },
  {
    id: 'c-tree-leaves-height',
    title: 'Cây nhị phân: Đếm số nút lá & Tính chiều cao cây',
    topic: 'trees',
    difficulty: 'Cơ bản',
    source: 'Đề Minh họa CK Câu 37 & 42',
    description: 'Viết hai hàm đệ quy bằng ngôn ngữ C: countLeaves(TNode *root) đếm số nút lá và treeHeight(TNode *root) tính chiều cao của cây nhị phân.',
    signature: 'int countLeaves(TNode *root);\nint treeHeight(TNode *root);',
    hint: 'countLeaves: NULL trả 0; nếu cả left và right đều NULL trả 1; ngược lại cộng kết quả 2 nhánh. treeHeight: NULL trả 0; trả 1 + max(treeHeight(left), treeHeight(right)).',
    pointerTrap: 'C chuẩn KHÔNG có sẵn hàm max() như std::max trong C++! Hãy dùng toán tử ba ngôi (l > r ? l : r) để code biên dịch sạch trên mọi trình biên dịch C.',
    blankTemplate: `int countLeaves(TNode *root) {
    if (root == NULL) return 0;
    if ({{0}} && {{1}}) return 1;
    return countLeaves(root->left) + countLeaves(root->right);
}

int treeHeight(TNode *root) {
    if (root == NULL) return {{2}};
    int lh = treeHeight(root->left);
    int rh = treeHeight(root->right);
    return 1 + ({{3}});
}`,
    blanks: [
      { placeholder: 'khong co con trai', accepted: ['root->left == NULL', '!root->left'] },
      { placeholder: 'khong co con phai', accepted: ['root->right == NULL', '!root->right'] },
      { placeholder: 'chieu cao cay rong', accepted: ['0'] },
      { placeholder: 'max giua lh va rh trong C', accepted: ['lh > rh ? lh : rh', 'lh >= rh ? lh : rh', 'rh > lh ? rh : lh'] }
    ],
    solution: `int countLeaves(TNode *root) {
    if (root == NULL) return 0;
    if (root->left == NULL && root->right == NULL) return 1;
    return countLeaves(root->left) + countLeaves(root->right);
}

int treeHeight(TNode *root) {
    if (root == NULL) return 0;
    int lh = treeHeight(root->left);
    int rh = treeHeight(root->right);
    return 1 + (lh > rh ? lh : rh);
}`
  },
  {
    id: 'c-queue-two-stacks',
    title: 'Cài đặt Hàng đợi (Queue) bằng 2 Ngăn xếp (S1, S2)',
    topic: 'linear',
    difficulty: 'Trung bình',
    source: 'Đề Minh họa CK Câu 45',
    description: 'Cho sẵn struct Stack với push(), pop(), isEmpty(). Cài đặt Queue2S gồm 2 Stack s1 (đầu vào) và s2 (đầu ra) với 2 thao tác enQueue2S và deQueue2S đảm bảo đúng nguyên tắc FIFO.',
    signature: 'typedef struct { Stack s1, s2; } Queue2S;\nvoid enQueue2S(Queue2S *q, int x);\nint deQueue2S(Queue2S *q);',
    hint: 'enQueue2S: chỉ cần push(&q->s1, x). deQueue2S: nếu isEmpty(&q->s2) thì trong khi !isEmpty(&q->s1) đẩy pop(&q->s1) sang s2; cuối cùng trả pop(&q->s2).',
    pointerTrap: 'Chỉ được đổ từ s1 sang s2 KHI s2 RỖNG! Nếu s2 vẫn còn phần tử mà bạn đổ thêm s1 đè lên trên sẽ làm đảo lộn thứ tự FIFO ngay lập tức!',
    blankTemplate: `void enQueue2S(Queue2S *q, int x) {
    push({{0}}, x);
}

int deQueue2S(Queue2S *q) {
    if ({{1}}) {
        while ({{2}}) {
            push(&q->s2, pop(&q->s1));
        }
    }
    if (isEmpty(&q->s2)) return -1;
    return {{3}};
}`,
    blanks: [
      { placeholder: 'dia chi stack s1', accepted: ['&q->s1', '&(q->s1)'] },
      { placeholder: 'kiem tra s2 rong', accepted: ['isEmpty(&q->s2)', 'isEmpty(&(q->s2))'] },
      { placeholder: 'do het s1 sang s2', accepted: ['!isEmpty(&q->s1)', 'isEmpty(&q->s1) == 0'] },
      { placeholder: 'lay phan tu dau ra', accepted: ['pop(&q->s2)', 'pop(&(q->s2))'] }
    ],
    solution: `void enQueue2S(Queue2S *q, int x) {
    push(&q->s1, x); // O(1)
}

int deQueue2S(Queue2S *q) {
    if (isEmpty(&q->s2)) {
        while (!isEmpty(&q->s1)) {
            push(&q->s2, pop(&q->s1));
        }
    }
    if (isEmpty(&q->s2)) return -1; // Hang doi rong
    return pop(&q->s2); // Amortized O(1)
}`
  }
];
