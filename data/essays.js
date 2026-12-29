window.DSA_ESSAYS = [
  {
    id: 'es-dijkstra-20202',
    title: 'Lập bảng Dijkstra (d, p, k) chuẩn mẫu ET2100',
    topic: 'graphs',
    category: 'Đồ thị & Ma trận',
    source: 'Cuối kỳ 2020.2 + Bài mẫu 20193316',
    prompt: 'Cho đồ thị vô hướng G gồm 6 đỉnh theo dãy khóa K = {76, 69, 78, 62, 25, 89} (tương ứng chỉ số 1..6) có ma trận trọng số A dưới đây (θ là không có cạnh nối). Hãy tìm đường đi ngắn nhất từ đỉnh nhỏ nhất (25) đến tất cả các đỉnh còn lại bằng thuật toán Dijkstra, trình bày chuẩn bảng (d, p, k).',
    visualHtml: `
      <table class="dsa-table">
        <thead><tr><th>Đỉnh</th><th>76</th><th>69</th><th>78</th><th>62</th><th>25</th><th>89</th></tr></thead>
        <tbody>
          <tr><th>76</th><td>θ</td><td>2</td><td>2</td><td>θ</td><td>θ</td><td>θ</td></tr>
          <tr><th>69</th><td>2</td><td>θ</td><td>3</td><td>6</td><td>2</td><td>θ</td></tr>
          <tr><th>78</th><td>2</td><td>3</td><td>θ</td><td>5</td><td>θ</td><td>3</td></tr>
          <tr><th>62</th><td>θ</td><td>6</td><td>5</td><td>θ</td><td>4</td><td>1</td></tr>
          <tr><th>25</th><td>θ</td><td>2</td><td>θ</td><td>4</td><td>θ</td><td>θ</td></tr>
          <tr><th>89</th><td>θ</td><td>θ</td><td>3</td><td>1</td><td>θ</td><td>θ</td></tr>
        </tbody>
      </table>`,
    steps: [
      {
        title: 'Bước 0 (Begin) — Khởi tạo bảng (d, p, k)',
        html: '<p>Mỗi đỉnh gồm 3 cột: <code>d</code> (khoảng cách ngắn nhất tạm thời), <code>p</code> (đỉnh đi trước), <code>k</code> (<code>F</code> = chưa cố định, <code>T</code> = đã cố định). Đặt đỉnh xuất phát <strong>25</strong> có <code>d = 0, p = -, k = F</code>; tất cả đỉnh khác <code>d = ∞, p = -, k = F</code>.</p>'
      },
      {
        title: 'Bước 1 — Chốt đỉnh 25 (d = 0)',
        html: '<p>Chọn đỉnh <strong>25</strong> (có d nhỏ nhất = 0, k = F) → đánh dấu <code>k = T</code>. Cập nhật các đỉnh kề với 25 là <strong>69</strong> (w=2 → d=2, p=25) và <strong>62</strong> (w=4 → d=4, p=25).</p>'
      },
      {
        title: 'Bước 2 — Chốt đỉnh 69 (d = 2)',
        html: '<p>Trong các đỉnh còn <code>k = F</code>, nhỏ nhất là <strong>69</strong> (d=2) → chốt <code>k = T</code>. Cập nhật các đỉnh kề chưa chốt của 69:<br>• <strong>76</strong>: 2 + 2 = 4 &lt; ∞ → (4, 69)<br>• <strong>78</strong>: 2 + 3 = 5 &lt; ∞ → (5, 69)<br>• <strong>62</strong>: 2 + 6 = 8 &gt; 4 → giữ nguyên (4, 25).</p>'
      },
      {
        title: 'Bước 3 → Bước 6 — Chốt lần lượt 76, 62, 78, 89',
        html: '<p>• <strong>Bước 3:</strong> Giữa 76 (d=4) và 62 (d=4), chọn chốt <strong>76</strong> (d=4). Kề chưa chốt là 78: 4 + 2 = 6 &gt; 5 → giữ nguyên.<br>• <strong>Bước 4:</strong> Chốt <strong>62</strong> (d=4). Cập nhật kề <strong>89</strong>: 4 + 1 = 5 &lt; ∞ → (5, 62). (78: 4+5=9 &gt; 5 → giữ nguyên).<br>• <strong>Bước 5:</strong> Chốt <strong>78</strong> (d=5). Kề 89: 5+3=8 &gt; 5 → giữ nguyên.<br>• <strong>Bước 6:</strong> Chốt đỉnh cuối <strong>89</strong> (d=5). Hoàn tất!</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>Bảng Dijkstra chuẩn mẫu ET2100 (d, p, k):</strong></p>
      <div style="overflow-x:auto">
      <table class="dsa-table full-width">
        <thead>
          <tr>
            <th rowspan="2">Bước</th>
            <th colspan="3">76</th><th colspan="3">69</th><th colspan="3">78</th>
            <th colspan="3">62</th><th colspan="3">25</th><th colspan="3">89</th>
          </tr>
          <tr>
            <th>d</th><th>p</th><th>k</th><th>d</th><th>p</th><th>k</th><th>d</th><th>p</th><th>k</th>
            <th>d</th><th>p</th><th>k</th><th>d</th><th>p</th><th>k</th><th>d</th><th>p</th><th>k</th>
          </tr>
        </thead>
        <tbody>
          <tr><th>Begin</th><td>∞</td><td>-</td><td>F</td><td>∞</td><td>-</td><td>F</td><td>∞</td><td>-</td><td>F</td><td>∞</td><td>-</td><td>F</td><td class="hl-cell">0</td><td>-</td><td>F</td><td>∞</td><td>-</td><td>F</td></tr>
          <tr><th>1</th><td>∞</td><td>-</td><td>F</td><td>2</td><td>25</td><td>F</td><td>∞</td><td>-</td><td>F</td><td>4</td><td>25</td><td>F</td><td class="fixed-cell">0</td><td class="fixed-cell">-</td><td class="fixed-cell">T</td><td>∞</td><td>-</td><td>F</td></tr>
          <tr><th>2</th><td>4</td><td>69</td><td>F</td><td class="fixed-cell">2</td><td class="fixed-cell">25</td><td class="fixed-cell">T</td><td>5</td><td>69</td><td>F</td><td>4</td><td>25</td><td>F</td><td colspan="3"></td><td>∞</td><td>-</td><td>F</td></tr>
          <tr><th>3</th><td class="fixed-cell">4</td><td class="fixed-cell">69</td><td class="fixed-cell">T</td><td colspan="3"></td><td>5</td><td>69</td><td>F</td><td>4</td><td>25</td><td>F</td><td colspan="3"></td><td>∞</td><td>-</td><td>F</td></tr>
          <tr><th>4</th><td colspan="3"></td><td colspan="3"></td><td>5</td><td>69</td><td>F</td><td class="fixed-cell">4</td><td class="fixed-cell">25</td><td class="fixed-cell">T</td><td colspan="3"></td><td>5</td><td>62</td><td>F</td></tr>
          <tr><th>5</th><td colspan="3"></td><td colspan="3"></td><td class="fixed-cell">5</td><td class="fixed-cell">69</td><td class="fixed-cell">T</td><td colspan="3"></td><td colspan="3"></td><td>5</td><td>62</td><td>F</td></tr>
          <tr><th>6</th><td colspan="3"></td><td colspan="3"></td><td colspan="3"></td><td colspan="3"></td><td colspan="3"></td><td class="fixed-cell">5</td><td class="fixed-cell">62</td><td class="fixed-cell">T</td></tr>
        </tbody>
      </table>
      </div>
      <p><strong>Truy vết từ 25 đến các đỉnh còn lại:</strong> 25→69 (2); 25→69→76 (4); 25→69→78 (5); 25→62 (4); 25→62→89 (5).</p>`
  },
  {
    id: 'es-sort-20202',
    title: 'Chạy tay Selection Sort & Partition Sort (chốt đầu)',
    topic: 'sorting',
    category: 'Chạy tay bảng/mảng',
    source: 'Cuối kỳ 2020.2 + Bài mẫu 20193316',
    prompt: 'Cho dãy khóa K = {76, 69, 78, 62, 25, 89}. Trình bày chi tiết sự thay đổi của dãy K qua từng bước khi thực hiện:\na) Sắp xếp lựa chọn (Selection Sort).\nb) Thao tác phân đoạn đầu tiên của sắp xếp phân đoạn (Partition Sort — chọn chốt là phần tử đầu).',
    steps: [
      {
        title: 'Bước 1 — Ý tưởng lập bảng Selection Sort',
        html: '<p>Lập bảng gồm cột <strong>Bước</strong>, <strong>Min tìm được</strong> và trạng thái 6 ô <code>A1..A6</code>. Mỗi bước chọn phần tử nhỏ nhất trong đoạn chưa sắp và đổi chỗ với phần tử đầu đoạn đó.</p>'
      },
      {
        title: 'Bước 2 — Quy tắc Partition Sort (chốt đầu = 76)',
        html: '<p>Chọn chốt <code>pivot = 76</code> (A1). Quét <code>i</code> từ trái sang tìm phần tử <code>&gt; 76</code> (gặp <strong>78</strong>), quét <code>j</code> từ phải sang tìm <code>&lt;= 76</code> (gặp <strong>25</strong>) → đổi chỗ 78 ↔ 25.</p>'
      },
      {
        title: 'Bước 3 — Đặt chốt về đúng vị trí',
        html: '<p>Quét tiếp: <code>i</code> dừng ở 78 (idx 5), <code>j</code> dừng ở 62 (idx 4). Lúc này <code>i &gt; j</code> → đổi chỗ chốt <strong>76</strong> với <code>A[j] = 62</code>.</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>a) Bảng Selection Sort:</strong></p>
      <table class="dsa-table">
        <thead><tr><th>Bước</th><th>Min</th><th>A1</th><th>A2</th><th>A3</th><th>A4</th><th>A5</th><th>A6</th></tr></thead>
        <tbody>
          <tr><td>0 (Ban đầu)</td><td>—</td><td>76</td><td>69</td><td>78</td><td>62</td><td class="hl-cell">25</td><td>89</td></tr>
          <tr><td>1</td><td>25</td><td class="fixed-cell">25</td><td>69</td><td>78</td><td class="hl-cell">62</td><td>76</td><td>89</td></tr>
          <tr><td>2</td><td>62</td><td class="fixed-cell">25</td><td class="fixed-cell">62</td><td>78</td><td class="hl-cell">69</td><td>76</td><td>89</td></tr>
          <tr><td>3</td><td>69</td><td class="fixed-cell">25</td><td class="fixed-cell">62</td><td class="fixed-cell">69</td><td>78</td><td class="hl-cell">76</td><td>89</td></tr>
          <tr><td>4</td><td>76</td><td class="fixed-cell">25</td><td class="fixed-cell">62</td><td class="fixed-cell">69</td><td class="fixed-cell">76</td><td class="hl-cell">78</td><td>89</td></tr>
          <tr><td>5</td><td>78</td><td class="fixed-cell">25</td><td class="fixed-cell">62</td><td class="fixed-cell">69</td><td class="fixed-cell">76</td><td class="fixed-cell">78</td><td class="fixed-cell">89</td></tr>
        </tbody>
      </table>
      <p><strong>b) Partition Sort (phân đoạn lần đầu, chốt = 76):</strong></p>
      <ul>
        <li>Step 1 (Ban đầu, chốt <strong>[76]</strong>): <code>[76] 69 (78) 62 (25) 89</code> → đổi 78 ↔ 25</li>
        <li>Step 2: <code>[76] 69 25 (62) (78) 89</code> → <code>i</code> ở 78, <code>j</code> ở 62 (<code>i &gt; j</code>) → đổi chốt 76 ↔ 62</li>
        <li>Step 3 (Kết thúc phân đoạn 1): <code>62 69 25 <strong>[76]</strong> 78 89</code> (trái toàn ≤ 76, phải toàn ≥ 76).</li>
      </ul>`
  },
  {
    id: 'es-stack-20202',
    title: 'Mô tả bảng trạng thái Stack N=4 với dãy thao tác 0/1',
    topic: 'linear',
    category: 'Chạy tay bảng/mảng',
    source: 'Cuối kỳ 2020.2 + Bài mẫu 20193316',
    prompt: 'Cho dãy khóa K = {76, 69, 78, 62, 25, 89} và ngăn xếp S có kích thước tối đa N = 4 (ban đầu rỗng, Top = 0). Lập bảng mô tả trạng thái Stack và chỉ số Top qua dãy thao tác A = {1, 1, 1, 0, 1, 0, 1}, trong đó Ai = 1 là Push phần tử tiếp theo của K vào Stack, Ai = 0 là Pop một phần tử ra khỏi Stack.',
    steps: [
      {
        title: 'Bước 1 — 3 thao tác Push đầu tiên (1, 1, 1)',
        html: '<p>Push lần lượt 76, 69, 78 → Stack = <code>[76, 69, 78]</code>, <code>Top = 3</code>.</p>'
      },
      {
        title: 'Bước 2 — Pop, Push 62, Pop, Push 25 (0, 1, 0, 1)',
        html: '<p>• <code>0</code>: Pop 78 → còn <code>[76, 69]</code>, Top = 2.<br>• <code>1</code>: Push 62 (phần tử thứ 4 của K) → <code>[76, 69, 62]</code>, Top = 3.<br>• <code>0</code>: Pop 62 → còn <code>[76, 69]</code>, Top = 2.<br>• <code>1</code>: Push 25 (phần tử thứ 5 của K) → <code>[76, 69, 25]</code>, Top = 3.</p>'
      }
    ],
    finalAnswerHtml: `
      <table class="dsa-table">
        <thead><tr><th>Thao tác</th><th>A1</th><th>A2</th><th>A3</th><th>A4</th><th>Top</th></tr></thead>
        <tbody>
          <tr><td>1 (Push 76)</td><td>76</td><td></td><td></td><td></td><td>1</td></tr>
          <tr><td>1 (Push 69)</td><td>76</td><td>69</td><td></td><td></td><td>2</td></tr>
          <tr><td>1 (Push 78)</td><td>76</td><td>69</td><td>78</td><td></td><td>3</td></tr>
          <tr><td>0 (Pop 78)</td><td>76</td><td>69</td><td></td><td></td><td>2</td></tr>
          <tr><td>1 (Push 62)</td><td>76</td><td>69</td><td>62</td><td></td><td>3</td></tr>
          <tr><td>0 (Pop 62)</td><td>76</td><td>69</td><td></td><td></td><td>2</td></tr>
          <tr><td>1 (Push 25)</td><td>76</td><td>69</td><td class="hl-cell">25</td><td></td><td><strong>3</strong></td></tr>
        </tbody>
      </table>`
  },
  {
    id: 'es-bst-heap-20202',
    title: 'Dựng BST, duyệt 3 thứ tự & Vun đống Max-Heap từ dãy K',
    topic: 'heap',
    category: 'Cây & BST/AVL',
    source: 'Cuối kỳ 2020.2 + Bài mẫu 20193316',
    prompt: 'Cho dãy khóa K = {76, 69, 78, 62, 25, 89}.\na) Dựng cây nhị phân tìm kiếm (BST) từ dãy K và ghi ra thứ tự duyệt Trước (NLR), Giữa (LNR), Sau (LRN).\nb) Vẽ cây nhị phân hoàn chỉnh lưu dãy K và thực hiện các bước vun đống ban đầu (Max-Heap) cho thuật toán Heap Sort.',
    steps: [
      {
        title: 'Bước 1 — Dựng BST từ K = {76, 69, 78, 62, 25, 89}',
        html: '<p>Gốc <strong>76</strong>. 69 &lt; 76 (trái 76); 78 &gt; 76 (phải 76); 62 &lt; 69 (trái 69); 25 &lt; 62 (trái 62); 89 &gt; 78 (phải 78).</p>'
      },
      {
        title: 'Bước 2 — 3 thứ tự duyệt BST',
        html: '<p>• Trước (NLR): <code>76, 69, 62, 25, 78, 89</code><br>• Giữa (LNR — luôn tăng dần): <code>25, 62, 69, 76, 78, 89</code><br>• Sau (LRN): <code>25, 62, 69, 89, 78, 76</code>.</p>'
      },
      {
        title: 'Bước 3 — Vun Max-Heap trên cây hoàn chỉnh [76, 69, 78, 62, 25, 89]',
        html: '<p>Đánh số 1..6. Các nút lá 4, 5, 6 (62, 25, 89) đã được vun. Vun từ nút nhánh lớn nhất <code>i = ⌊6/2⌋ = 3</code> về 1:<br>• <strong>Step 1 (i = 3, nút 78)</strong>: con trái là 89 &gt; 78 → đổi 78 ↔ 89 → <code>[76, 69, 89, 62, 25, 78]</code>.<br>• <strong>Step 2 (i = 2, nút 69)</strong>: con là 62 và 25 đều &lt; 69 → giữ nguyên.<br>• <strong>Step 3 (i = 1, nút 76)</strong>: con là 69 và 89 → đổi 76 ↔ 89 → <code>[89, 69, 76, 62, 25, 78]</code>. Kiểm tra tiếp tại i = 3 (76 có con trái 78 &gt; 76) → đổi 76 ↔ 78!</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>a) Kết quả duyệt BST:</strong></p>
      <ul>
        <li>Duyệt trước (NLR): <code>76, 69, 62, 25, 78, 89</code></li>
        <li>Duyệt giữa (LNR): <code>25, 62, 69, 76, 78, 89</code></li>
        <li>Duyệt sau (LRN): <code>25, 62, 69, 89, 78, 76</code></li>
      </ul>
      <p><strong>b) Kết quả Max-Heap cuối cùng (1-indexed):</strong></p>
      <p><code>[89, 69, 78, 62, 25, 76]</code> — Gốc 89 (trái: 69 [62, 25]; phải: 78 [trái: 76]). Đều thỏa Cha ≥ Con!</p>`
  },
  {
    id: 'es-warshall-ad',
    title: 'Xây dựng ma trận đường đi P (Warshall) & Kiểm tra đường đi độ dài d (Aᵈ)',
    topic: 'graphs',
    category: 'Đồ thị & Ma trận',
    source: 'Đề cương ôn tập mục 8.d.iii',
    prompt: 'Cho đồ thị có hướng 4 đỉnh {1, 2, 3, 4} với các cung: 1→2, 2→3, 2→4, 3→4.\na) Viết ma trận đỉnh kề A.\nb) Dùng thuật toán Warshall xây dựng ma trận đường đi P và cho biết có đường đi từ 1→4 và từ 4→1 hay không.\nc) Tính A² và A³ để kiểm tra có đường đi độ dài đúng bằng 2 và đúng bằng 3 từ 1 đến 4 hay không (nếu có thì có mấy đường?).',
    steps: [
      {
        title: 'Bước 1 — Ma trận đỉnh kề A',
        html: '<p>Dòng 1: <code>[0, 1, 0, 0]</code>; Dòng 2: <code>[0, 0, 1, 1]</code>; Dòng 3: <code>[0, 0, 0, 1]</code>; Dòng 4: <code>[0, 0, 0, 0]</code>.</p>'
      },
      {
        title: 'Bước 2 — Thuật toán Warshall (mẹo OR theo dòng)',
        html: '<p>Khởi tạo P<sup>(0)</sup> = A. Với từng k = 1..4: tìm các dòng i có cột k bằng 1, lấy <strong>Dòng i = Dòng i OR Dòng k</strong>.<br>• k=1: cột 1 toàn 0 → P<sup>(1)</sup> = P<sup>(0)</sup>.<br>• k=2: dòng 1 có cột 2 = 1 → Dòng 1 := [0,1,0,0] OR [0,0,1,1] = <strong>[0,1,1,1]</strong>.<br>• k=3, k=4: không làm thay đổi thêm phần tử nào.</p>'
      },
      {
        title: 'Bước 3 — Tính lũy thừa ma trận A² và A³',
        html: '<p>Nhân ma trận số học thường: <code>(A<sup>2</sup>)[i][j] = Σ A[i][t] · A[t][j]</code> cho biết <strong>số lượng đường đi độ dài 2</strong> từ i đến j; <code>A<sup>3</sup> = A<sup>2</sup> × A</code> cho số đường đi độ dài 3.</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>Ma trận đường đi P (sau Warshall):</strong></p>
      <table class="dsa-table">
        <thead><tr><th>P</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
        <tbody>
          <tr><th>1</th><td>0</td><td>1</td><td>1</td><td class="hl-cell">1</td></tr>
          <tr><th>2</th><td>0</td><td>0</td><td>1</td><td>1</td></tr>
          <tr><th>3</th><td>0</td><td>0</td><td>0</td><td>1</td></tr>
          <tr><th>4</th><td class="hl-cell">0</td><td>0</td><td>0</td><td>0</td></tr>
        </tbody>
      </table>
      <p>• Tra <code>P[1][4] = 1</code> → <strong>Có</strong> đường đi từ 1 đến 4. Tra <code>P[4][1] = 0</code> → <strong>Không có</strong> đường đi từ 4 đến 1.</p>
      <p><strong>Ma trận A<sup>2</sup> và A<sup>3</sup>:</strong></p>
      <ul>
        <li><code>A<sup>2</sup></code> có các ô bằng 1 tại: (1,3), (1,4), (2,4) → có <strong>1 đường đi độ dài 2</strong> từ 1→4 (<code>1→2→4</code>).</li>
        <li><code>A<sup>3</sup></code> chỉ có duy nhất ô <code>A<sup>3</sup>[1][4] = 1</code> → có <strong>1 đường đi độ dài 3</strong> từ 1→4 (<code>1→2→3→4</code>).</li>
      </ul>`
  },
  {
    id: 'es-hash-doc',
    title: 'Phân tích Hàm băm K = {30, 20, 11, 9, 3, 60} (mod 4 & mod 5)',
    topic: 'searching',
    category: 'Chạy tay bảng/mảng',
    source: 'Ví dụ gốc trong Đề cương mục 7.c',
    prompt: 'Cho tập khóa K = {30, 20, 11, 9, 3, 60}.\na) Tính địa chỉ băm với H₁(k) = k mod 4 và H₂(k) = k mod 5. Chỉ ra các vị trí xảy ra đụng độ (collision).\nb) Vẽ trạng thái bảng băm khi xử lý đụng độ bằng phương pháp Nối kết trực tiếp (Chaining).\nc) Nếu muốn xử lý bằng Dò tuyến tính (Linear Probing) với kích thước bảng m = 7 (H₃(k) = k mod 7), hãy điền trạng thái cuối cùng của bảng.',
    steps: [
      {
        title: 'Bước 1 — Tính k mod 4 và k mod 5',
        html: '<p>• <code>k mod 4</code>: 30→2, 20→0, 11→3, 9→1, 3→<strong>3 (đụng 11)</strong>, 60→<strong>0 (đụng 20)</strong>.<br>• <code>k mod 5</code>: 30→0, 20→<strong>0 (đụng 30)</strong>, 11→1, 9→4, 3→3, 60→<strong>0 (đụng lần 2)</strong>.</p>'
      },
      {
        title: 'Bước 2 — Dò tuyến tính với m = 7: H_i(k) = (k mod 7 + i) mod 7',
        html: '<p>30 mod 7 = 2 (đặt ô 2); 20 mod 7 = 6 (ô 6); 11 mod 7 = 4 (ô 4); 9 mod 7 = 2 (đụng 30 → thử ô 3 trống → đặt ô 3); 3 mod 7 = 3 (đụng 9 → thử 4 đụng 11 → thử 5 trống → đặt ô 5); 60 mod 7 = 4 (đụng 4, 5, 6 → vòng về ô 0 trống → đặt ô 0!).</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>a &amp; b) Bảng băm Nối kết trực tiếp (Separate Chaining):</strong></p>
      <table class="dsa-table full-width">
        <thead><tr><th>Ô</th><th class="left">H<sub>1</sub>(k) = k mod 4</th><th class="left">H<sub>2</sub>(k) = k mod 5</th></tr></thead>
        <tbody>
          <tr><td>0</td><td class="left">20 → 60 <em>(đụng độ)</em></td><td class="left">30 → 20 → 60 <em>(dồn cụm 3 khóa!)</em></td></tr>
          <tr><td>1</td><td class="left">9</td><td class="left">11</td></tr>
          <tr><td>2</td><td class="left">30</td><td class="left">(trống)</td></tr>
          <tr><td>3</td><td class="left">11 → 3 <em>(đụng độ)</em></td><td class="left">3</td></tr>
          <tr><td>4</td><td class="left">—</td><td class="left">9</td></tr>
        </tbody>
      </table>
      <p><strong>c) Bảng băm Dò tuyến tính với m = 7:</strong> <code>[0: 60 | 1: — | 2: 30 | 3: 9 | 4: 11 | 5: 3 | 6: 20]</code>.</p>`
  },
  {
    id: 'es-gen-to-bin',
    title: 'Chuyển Cây tổng quát cấp d sang Cây nhị phân',
    topic: 'trees',
    category: 'Cây & BST/AVL',
    source: 'Đề cương mục 5 + Câu 3 đề 2024.1',
    prompt: 'Cho cây tổng quát T biểu diễn dạng ngoặc: A(B, C(E(J, K), F), D(G, H, I)).\na) Xác định cấp d của cây T. Nếu cài đặt trực tiếp bằng lưu trữ móc nối thì mỗi nút có bao nhiêu thành phần và lãng phí bao nhiêu con trỏ NULL?\nb) Chuyển cây T sang cây nhị phân tương ứng theo quy tắc "Con trái nhất – Em kế cận" và chỉ rõ con trái (L), con phải (R) của từng nút.',
    steps: [
      {
        title: 'Bước 1 — Cấp của cây và số con trỏ NULL',
        html: '<p>A có 3 con (B, C, D); D có 3 con (G, H, I); các nút khác ≤ 2 con → <strong>cấp d = 3</strong>. Cài trực tiếp cần <code>d + 1 = 4</code> thành phần/nút (1 data + 3 con trỏ). Toàn cây có <code>n = 11</code> nút → tổng số con trỏ = <code>11 × 3 = 33</code>, chỉ dùng <code>n - 1 = 10</code> liên kết → lãng phí <strong>23 con trỏ NULL</strong>!</p>'
      },
      {
        title: 'Bước 2 — Quy tắc chuyển sang Cây nhị phân',
        html: '<p>Với mọi nút X: <code>X.left</code> = con đầu tiên của X; <code>X.right</code> = em kế cận ngay bên phải X (cùng cha với X).</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>Bảng cấu trúc Cây nhị phân chuyển đổi (Left = Con đầu, Right = Em kề):</strong></p>
      <table class="dsa-table">
        <thead><tr><th>Nút</th><th>Con trái (Left)</th><th>Con phải (Right)</th></tr></thead>
        <tbody>
          <tr><td><strong>A</strong> (Gốc)</td><td>B</td><td>NULL</td></tr>
          <tr><td><strong>B</strong></td><td>NULL</td><td>C</td></tr>
          <tr><td><strong>C</strong></td><td>E</td><td>D</td></tr>
          <tr><td><strong>E</strong></td><td>J</td><td>F</td></tr>
          <tr><td><strong>J</strong></td><td>NULL</td><td>K</td></tr>
          <tr><td><strong>F, K, I</strong></td><td>NULL</td><td>NULL</td></tr>
          <tr><td><strong>D</strong></td><td>G</td><td>NULL</td></tr>
          <tr><td><strong>G</strong></td><td>NULL</td><td>H</td></tr>
          <tr><td><strong>H</strong></td><td>NULL</td><td>I</td></tr>
        </tbody>
      </table>`
  },
  {
    id: 'es-topo-kahn',
    title: 'Xây dựng thứ tự Topo bằng thuật toán Kahn (Xóa đỉnh bậc vào = 0)',
    topic: 'graphs',
    category: 'Đồ thị & Ma trận',
    source: 'Đề cương mục 8.d.ii',
    prompt: 'Cho đồ thị có hướng 6 đỉnh {1, 2, 3, 4, 5, 6} với các cung: 1→2, 1→3, 2→4, 3→4, 3→5, 4→6, 5→6.\na) Tính bán bậc vào deg⁻ của từng đỉnh.\nb) Trình bày từng bước xây dựng thứ tự Topo bằng thuật toán Kahn (nếu nhiều đỉnh cùng có deg⁻ = 0 thì chọn đỉnh nhỏ hơn trước). Khi nào đồ thị KHÔNG có thứ tự Topo?',
    steps: [
      {
        title: 'Bước 1 — Tính bán bậc vào ban đầu',
        html: '<p><code>deg<sup>-</sup>(1) = 0</code>, <code>deg<sup>-</sup>(2) = 1</code>, <code>deg<sup>-</sup>(3) = 1</code>, <code>deg<sup>-</sup>(4) = 2</code>, <code>deg<sup>-</sup>(5) = 1</code>, <code>deg<sup>-</sup>(6) = 2</code>. Hàng đợi ban đầu <code>Q = [1]</code>.</p>'
      },
      {
        title: 'Bước 2 — Lần lượt xóa đỉnh có deg⁻ = 0',
        html: '<p>• Lấy <strong>1</strong> → giảm deg<sup>-</sup>(2)=0, deg<sup>-</sup>(3)=0 → Q = [2, 3].<br>• Lấy <strong>2</strong> → giảm deg<sup>-</sup>(4)=1 → Q = [3].<br>• Lấy <strong>3</strong> → giảm deg<sup>-</sup>(4)=0, deg<sup>-</sup>(5)=0 → Q = [4, 5].<br>• Lấy <strong>4</strong> → giảm deg<sup>-</sup>(6)=1 → Q = [5].<br>• Lấy <strong>5</strong> → giảm deg<sup>-</sup>(6)=0 → Q = [6].<br>• Lấy <strong>6</strong> → kết thúc!</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>Thứ tự Topo thu được:</strong> <code>1 → 2 → 3 → 4 → 5 → 6</code> (hoặc <code>1 → 3 → 2 → 4 → 5 → 6</code> nếu ưu tiên 3 trước 2).</p>
      <p><strong>Điều kiện không tồn tại thứ tự Topo:</strong> Khi hàng đợi Q rỗng mà số đỉnh đã lấy ra <strong>nhỏ hơn n</strong> → chứng tỏ phần còn lại chứa ít nhất một <strong>chu trình có hướng</strong> (không phải DAG).</p>`
  },
  {
    id: 'es-stack-queue-2016',
    title: 'Biến đổi Stack S bằng Queue Q (Đề 2016 Câu 2 & Đề 2015 Câu 3)',
    topic: 'linear',
    category: 'Chạy tay bảng/mảng',
    source: 'Đề thi 2016 Câu 2 & Đề thi 2015 Câu 3',
    prompt: 'Cho ngăn xếp S = [1, 2, 3] (đỉnh ở bên phải là 3) và hàng đợi Q rỗng. Chỉ sử dụng S, Q và tối đa 1 biến nguyên x (không dùng CTDL khác), hãy liệt kê dãy thao tác Push/Pop/enQueue/deQueue để thu được:\na) S = [1, 3]\nb) S = [3, 2, 1]',
    steps: [
      {
        title: 'Gợi ý câu a — Muốn xóa phần tử 2 nằm giữa Stack',
        html: '<p>Dùng biến <code>x</code> giữ đỉnh 3 (<code>x = S.Pop()</code>), bỏ 2 bằng <code>S.Pop()</code>, rồi đẩy lại <code>x</code> vào S!</p>'
      },
      {
        title: 'Gợi ý câu b — Đảo ngược hoàn toàn Stack bằng Queue',
        html: '<p>Khi Pop lần lượt từ S sang enQueue vào Q, thứ tự đi ra khỏi S là <code>3, 2, 1</code>. Do Queue là FIFO, khi deQueue từ Q rồi Push trở lại S, phần tử 3 vào trước nằm đáy, 1 vào sau nằm đỉnh → <code>S = [3, 2, 1]</code>!</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>a) Thu được S = [1, 3]:</strong></p>
      <ol>
        <li><code>x = Pop(S)</code> → x = 3, S = [1, 2]</li>
        <li><code>Pop(S)</code> → bỏ 2, S = [1]</li>
        <li><code>Push(S, x)</code> → S = [1, 3].</li>
      </ol>
      <p><strong>b) Thu được S = [3, 2, 1] (đảo ngược S nhờ FIFO của Q):</strong></p>
      <ol>
        <li>Lặp 3 lần: <code>enQueue(Q, Pop(S))</code> → S rỗng, Q = [1, 2, 3] (đầu Q ở bên phải là 3)</li>
        <li>Lặp 3 lần: <code>Push(S, deQueue(Q))</code> → Push 3, rồi 2, rồi 1 → S = [3, 2, 1] (đỉnh là 1).</li>
      </ol>`
  },
  {
    id: 'es-mergesort-2016',
    title: 'Chạy tay Merge Sort & Khái niệm Sắp xếp ổn định',
    topic: 'sorting',
    category: 'Chạy tay bảng/mảng',
    source: 'Đề thi 2016 Câu 4',
    prompt: 'a) Sắp xếp mảng A = {1, 4, 10, 9, 6, 5, 3, 7, 2, 8} theo thứ tự tăng dần bằng thuật toán Sắp xếp trộn (Merge Sort).\nb) Nêu độ phức tạp trung bình, xấu nhất và bộ nhớ phụ của Merge Sort.\nc) Thế nào là thuật toán sắp xếp ổn định (Stable Sort)? Merge Sort có ổn định không?',
    steps: [
      {
        title: 'Bước 1 — Giai đoạn Chia (Divide)',
        html: '<p>Chia đôi liên tiếp: <code>[1,4,10,9,6]</code> và <code>[5,3,7,2,8]</code> → tiếp tục chia cho tới các mảng con 1 phần tử.</p>'
      },
      {
        title: 'Bước 2 — Giai đoạn Trộn (Merge) hai nửa',
        html: '<p>• Nửa trái: <code>[1,4,10]</code> &amp; <code>[9,6]</code> → <code>[1,4,10]</code> &amp; <code>[6,9]</code> → trộn ra <code>[1, 4, 6, 9, 10]</code>.<br>• Nửa phải: <code>[5,3,7]</code> &amp; <code>[2,8]</code> → <code>[3,5,7]</code> &amp; <code>[2,8]</code> → trộn ra <code>[2, 3, 5, 7, 8]</code>.</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>a) Trộn cuối cùng:</strong> Trộn <code>[1, 4, 6, 9, 10]</code> và <code>[2, 3, 5, 7, 8]</code> → <code>{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}</code>.</p>
      <p><strong>b) Độ phức tạp:</strong> Tốt nhất = Trung bình = Xấu nhất = <strong>O(n log n)</strong> (vì luôn chia đôi log<sub>2</sub>n mức, mỗi mức trộn O(n)). Không gian phụ: <strong>O(n)</strong>.</p>
      <p><strong>c) Tính ổn định (Stable Sort):</strong> Một thuật toán sắp xếp là <em>ổn định</em> nếu nó bảo toàn thứ tự tương đối ban đầu của các phần tử có giá trị khóa bằng nhau. <strong>Merge Sort LÀ thuật toán ổn định</strong> (khi <code>L[i] == R[j]</code>, ta luôn ưu tiên chọn <code>L[i]</code> từ nửa trái trước).</p>`
  },
  {
    id: 'es-zero-pairs-2016',
    title: 'Đếm số cặp hai số có tổng bằng 0 (Tối ưu O(n log n) / O(n))',
    topic: 'searching',
    category: 'Thiết kế thuật toán',
    source: 'Đề thi 2016 Câu 7',
    prompt: 'Cho dãy n số nguyên khác nhau đôi một (VD: -20, -10, -9, 1, 4, 9, 11, 20 → kết quả 2 cặp [-20, 20] và [-9, 9]). Hãy trình bày thuật toán đếm số cặp hai số có tổng bằng 0 và đánh giá độ phức tạp.',
    steps: [
      {
        title: 'Cách 1 (Ngây thơ) — 2 vòng lặp lồng nhau',
        html: '<p>Duyệt mọi cặp (i, j) với i &lt; j kiểm tra <code>a[i] + a[j] == 0</code> → đúng nhưng chỉ đạt <strong>O(n<sup>2</sup>)</strong> (ít điểm hơn).</p>'
      },
      {
        title: 'Cách 2 (Điểm cao) — Sắp xếp + Hai con trỏ (Two Pointers)',
        html: '<p>Sắp xếp tăng dần bằng MergeSort/HeapSort mất <strong>O(n log n)</strong>. Đặt <code>l = 0, r = n - 1</code>. Khi <code>l &lt; r</code>: tính <code>s = a[l] + a[r]</code>; nếu <code>s == 0</code> tăng <code>count</code>, <code>l++, r--</code>; nếu <code>s &lt; 0</code> tăng <code>l</code>; nếu <code>s &gt; 0</code> giảm <code>r</code> → tổng <strong>O(n log n)</strong>, không gian O(1)!</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>Giải pháp tối ưu nên trình bày khi đi thi:</strong></p>
      <ul>
        <li><strong>Cách sắp xếp + 2 con trỏ (chuẩn C, không cần thư viện Hash):</strong> Sort O(n log n) + quét 2 đầu O(n) → Tổng thời gian <strong>O(n log n)</strong>. (Hoặc sort + tìm kiếm nhị phân <code>-a[i]</code> cho các phần tử âm, cũng O(n log n).)</li>
        <li><strong>Cách Bảng băm (Hash Table):</strong> Duyệt từng <code>x</code>, kiểm tra <code>-x</code> đã có trong Hash Table chưa (O(1) TB), nếu có tăng <code>count</code>, rồi thêm <code>x</code> vào bảng → Thời gian trung bình <strong>O(n)</strong>, bộ nhớ phụ O(n).</li>
      </ul>`
  },
  {
    id: 'es-grid-bfs-2016',
    title: 'Đường đi ngắn nhất giữa 2 ô trên lưới 2D (BFS)',
    topic: 'graphs',
    category: 'Thiết kế thuật toán',
    source: 'Đề thi 2016 Câu 8',
    prompt: 'Cho lưới 2 chiều n × m gồm các ô 0 và 1. Hai ô giá trị 1 kề nhau theo 4 hướng (trên, dưới, trái, phải) được nối với nhau. Trình bày thuật toán đếm số ô trên đường đi ngắn nhất từ ô [r1, c1] tới ô [r2, c2]; nếu không đi được trả về -1.',
    steps: [
      {
        title: 'Bước 1 — Mô hình hóa thành Đồ thị không trọng số',
        html: '<p>Mỗi ô có giá trị <code>1</code> là một đỉnh; hai ô 1 kề 4 hướng có cạnh nối độ dài 1. Tìm đường đi ngắn nhất trên đồ thị không trọng số → dùng <strong>BFS (Queue)</strong>!</p>'
      },
      {
        title: 'Bước 2 — Các biến & CTDL cần dùng',
        html: '<p>• Hàng đợi <code>Queue</code> lưu tọa độ <code>(r, c)</code>.<br>• Mảng <code>dist[n][m]</code> khởi tạo toàn <code>-1</code> (vừa đánh dấu đã thăm, vừa lưu số ô đi tới được).<br>• 2 mảng hướng: <code>dr[4] = {-1, 1, 0, 0}</code>, <code>dc[4] = {0, 0, -1, 1}</code>.</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>Các bước chính thuật toán BFS trên lưới:</strong></p>
      <ol>
        <li>Kiểm tra biên: nếu ô <code>[r1, c1]</code> hoặc <code>[r2, c2]</code> bằng 0 → trả về <code>-1</code>.</li>
        <li>Khởi tạo <code>dist[r1][c1] = 1</code> (đếm theo số ô; hoặc 0 nếu đếm số bước — đọc kỹ ví dụ đề để đặt 0 hay 1!), đưa <code>(r1, c1)</code> vào Queue.</li>
        <li>Trong khi Queue khác rỗng: lấy <code>(r, c)</code> ra. Nếu <code>(r, c) == (r2, c2)</code> → trả về <code>dist[r][c]</code>.</li>
        <li>Thử 4 ô lân cận <code>(nr, nc)</code>: nếu nằm trong lưới, có giá trị <code>1</code> và <code>dist[nr][nc] == -1</code> thì đặt <code>dist[nr][nc] = dist[r][c] + 1</code> và đưa vào Queue.</li>
        <li>Hết Queue mà chưa tới đích → trả về <code>-1</code>.</li>
      </ol>
      <p><strong>Độ phức tạp:</strong> Thời gian <strong>O(n × m)</strong>, không gian <strong>O(n × m)</strong> (mỗi ô vào Queue tối đa 1 lần).</p>`
  },
  {
    id: 'es-count-100-2015',
    title: 'Đếm tần suất mảng số nguyên trong đoạn [1..100] (O(n))',
    topic: 'searching',
    category: 'Thiết kế thuật toán',
    source: 'Đề thi 2015 Câu 8',
    prompt: 'Cho dãy A gồm n số nguyên có giá trị trong đoạn từ 1 đến 100. Trình bày thủ tục đếm số lần xuất hiện của mỗi số nguyên có trong dãy A với thời gian nhanh nhất có thể và đánh giá độ phức tạp.',
    steps: [
      {
        title: 'Gợi ý — Tận dụng miền giá trị nhỏ [1..100]',
        html: '<p>Miền giá trị bị chặn bởi hằng số <code>K = 100</code> → dùng kỹ thuật <strong>mảng đếm phân phối (Counting Array / Direct Addressing)</strong> <code>cnt[101]</code> khởi tạo toàn 0!</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>Thủ tục tối ưu (O(n)):</strong></p>
      <ol>
        <li>Khởi tạo mảng <code>int cnt[101] = {0};</code> (O(100) = O(1)).</li>
        <li>Duyệt mảng A một lần duy nhất: <code>for (i = 0; i &lt; n; i++) cnt[A[i]]++;</code> (O(n)).</li>
        <li>Duyệt <code>v</code> từ 1 đến 100: nếu <code>cnt[v] &gt; 0</code> thì in ra <code>v</code> xuất hiện <code>cnt[v]</code> lần (O(1)).</li>
      </ol>
      <p><strong>Độ phức tạp:</strong> Thời gian <strong>O(n)</strong>, bộ nhớ phụ <strong>O(1)</strong> (cố định 101 ô nguyên) — tối ưu tuyệt đối!</p>`
  },
  {
    id: 'es-nsv-2016',
    title: 'Bài thưởng: All Nearest Smaller Values (Monotonic Stack O(n))',
    topic: 'linear',
    category: 'Thiết kế thuật toán',
    source: 'Đề thi 2016 Câu 9 (Điểm thưởng)',
    prompt: 'Cho dãy n số nguyên khác nhau đôi một (VD: 0, 8, 4, 12, 2, 10, 6, 14, 1). Với mỗi phần tử a[i], tìm số đứng trước và gần nó nhất nhưng nhỏ hơn nó (Output ví dụ: -, 0, 0, 4, 0, 2, 2, 6, 0). Trình bày thuật toán O(n) và giải thích tại sao độ phức tạp là O(n).',
    steps: [
      {
        title: 'Bước 1 — Dùng Ngăn xếp đơn điệu tăng (Monotonic Stack)',
        html: '<p>Duyệt <code>a[i]</code> từ trái sang phải. Nếu một phần tử trong Stack <code>&gt;= a[i]</code> thì nó sẽ KHÔNG BAO GIỜ là đáp án cho <code>a[i]</code> hay bất kỳ phần tử nào sau <code>a[i]</code> nữa (vì <code>a[i]</code> vừa nhỏ hơn vừa gần hơn!) → <strong>Pop bỏ luôn</strong>!</p>'
      },
      {
        title: 'Bước 2 — Chứng minh độ phức tạp O(n)',
        html: '<p>Dù có vòng <code>while</code> nằm trong vòng <code>for</code>, mỗi phần tử của mảng chỉ được <code>Push</code> vào Stack đúng <strong>1 lần</strong> và <code>Pop</code> ra tối đa <strong>1 lần</strong> → tổng số thao tác trên Stack ≤ 2n → <strong>O(n)</strong>!</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>Thuật toán (O(n) thời gian, O(n) không gian):</strong></p>
      <ol>
        <li>Khởi tạo Stack <code>S</code> rỗng.</li>
        <li>Với mỗi <code>i</code> từ 0 đến <code>n - 1</code>:
          <ul>
            <li>Trong khi <code>S</code> không rỗng và <code>Top(S) &gt;= a[i]</code>: thực hiện <code>Pop(S)</code>.</li>
            <li>Nếu <code>S</code> rỗng → không có số nhỏ hơn đứng trước (in <code>-</code>); ngược lại đáp án chính là <code>Top(S)</code>.</li>
            <li>Thực hiện <code>Push(S, a[i])</code>.</li>
          </ul>
        </li>
      </ol>`
  },
  {
    id: 'es-trace-stack-bin-222',
    title: 'Đọc hiểu code C: Stack đổi số thập phân sang nhị phân 8-bit',
    topic: 'linear',
    category: 'Chạy tay bảng/mảng',
    source: 'ET2100 2022.2 Bài 2 & 2023.1 Câu 2',
    prompt: 'Cho đoạn code C dùng mảng S[10] làm Stack (top = -1): vòng lặp for (i = 0; i < 8; i++) thực hiện push(x % 2); x /= 2; sau đó while (top >= 0) output[len++] = pop() | 0x30; (tương đương pop() + \'0\').\nHãy kẻ bảng mô tả trạng thái x, Stack S và cho biết chuỗi output 8 ký tự với:\na) x = 133 (Đề 2022.2)\nb) x = 47 (Đề 2023.1)',
    steps: [
      {
        title: 'Bước 1 — Hiểu mẹo | 0x30 và + \'0\' trong C',
        html: '<p>Mã ASCII của ký tự <code>\'0\'</code> là <code>48 = 0x30</code>, của <code>\'1\'</code> là <code>49 = 0x31</code>. Do đó <code>0 | 0x30 = \'0\'</code> và <code>1 | 0x30 = \'1\'</code> — tức là biến bit số 0/1 thành ký tự ASCII để in chuỗi nhị phân 8-bit!</p>'
      },
      {
        title: 'Bước 2 — Chia 2 lấy dư 8 lần với x = 133',
        html: '<p>133→dư 1 (66) → dư 0 (33) → dư 1 (16) → dư 0 (8) → dư 0 (4) → dư 0 (2) → dư 0 (1) → dư 1 (0). Stack S từ đáy lên đỉnh: <code>[1, 0, 1, 0, 0, 0, 0, 1]</code>.</p>'
      },
      {
        title: 'Bước 3 — Chia 2 lấy dư 8 lần với x = 47',
        html: '<p>47→dư 1 (23) → dư 1 (11) → dư 1 (5) → dư 1 (2) → dư 0 (1) → dư 1 (0) → dư 0 (0) → dư 0 (0). Stack S từ đáy lên đỉnh: <code>[1, 1, 1, 1, 0, 1, 0, 0]</code>.</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>a) Với x = 133 (Đề 2022.2):</strong> Pop ngược từ đỉnh xuống đáy thu được chuỗi 8-bit: <code>"10000101"</code> (kiểm tra: 128 + 4 + 1 = 133).</p>
      <p><strong>b) Với x = 47 (Đề 2023.1):</strong> Pop ngược từ đỉnh xuống đáy thu được chuỗi 8-bit: <code>"00101111"</code> (kiểm tra: 32 + 8 + 4 + 2 + 1 = 47).</p>`
  },
  {
    id: 'es-trace-siftup-heap-222',
    title: 'Đọc hiểu code C: Chèn từng phần tử vào Max-Heap & Min-Heap (Sift-Up)',
    topic: 'heap',
    category: 'Chạy tay bảng/mảng',
    source: 'ET2100 2022.2 Bài 4 & 2023.1 Câu 4',
    prompt: 'Xét hàm add(int v) chèn lần lượt các phần tử của mảng A vào mảng đống output[] (0-indexed, cha của k là i = (k - 1) / 2) bằng cách đặt v vào cuối rồi đẩy dần lên gốc (Sift-Up):\na) Max-Heap (dừng khi output[i] >= v) với A = {44, 66, 22, 33, 11, 55} (Đề 2022.2).\nb) Min-Heap (dừng khi output[i] <= v) với A = {44, 22, 33, 55, 66, 11} (Đề 2023.1).\nKẻ bảng trạng thái output[] sau mỗi lần gọi add().',
    steps: [
      {
        title: 'Bước 1 — Phân biệt Sift-Up (chèn từng phần tử) vs Build-Heap (vun từ dưới lên)',
        html: '<p><strong>Chú ý cực quan trọng!</strong> Ở bài này, code thêm từng phần tử vào cuối <code>output[count++]</code> rồi so với nút <strong>cha <code>(k - 1) / 2</code></strong> để đẩy ngược lên (Sift-Up) — khác với thuật toán Build-Heap nhận sẵn toàn mảng rồi vun xuống!</p>'
      },
      {
        title: 'Bước 2 — Chạy tay câu a (Max-Heap, A = {44, 66, 22, 33, 11, 55})',
        html: '<p>• add(44): <code>[44]</code><br>• add(66): 66 &gt; cha 44 → đẩy lên <code>[66, 44]</code><br>• add(22): 22 &lt; cha 66 → <code>[66, 44, 22]</code><br>• add(33): cha là idx 1 (44) ≥ 33 → <code>[66, 44, 22, 33]</code><br>• add(11): cha là idx 1 (44) ≥ 11 → <code>[66, 44, 22, 33, 11]</code><br>• add(55): k=5, cha i=2 (22) &lt; 55 → đổi lên idx 2; cha mới i=0 (66) ≥ 55 → dừng!</p>'
      },
      {
        title: 'Bước 3 — Chạy tay câu b (Min-Heap, A = {44, 22, 33, 55, 66, 11})',
        html: '<p>• add(44): <code>[44]</code><br>• add(22): 22 &lt; 44 → <code>[22, 44]</code><br>• add(33): 33 &gt; 22 → <code>[22, 44, 33]</code><br>• add(55), add(66): đều &gt; cha 44 → <code>[22, 44, 33, 55, 66]</code><br>• add(11): k=5, cha i=2 (33) &gt; 11 → đổi lên idx 2; cha mới i=0 (22) &gt; 11 → đổi thẳng lên gốc idx 0!</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>a) Kết quả Max-Heap (Đề 2022.2):</strong> <code>output = { 66, 44, 55, 33, 11, 22 }</code>.</p>
      <p><strong>b) Kết quả Min-Heap (Đề 2023.1):</strong> <code>output = { 11, 44, 22, 55, 66, 33 }</code>.</p>`
  },
  {
    id: 'es-trace-ll-even-odd-222',
    title: 'Đọc hiểu code C: DSLK đơn chẵn chèn cuối, lẻ chèn đầu',
    topic: 'storage',
    category: 'Chạy tay bảng/mảng',
    source: 'ET2100 2022.2 Bài 3 & 2023.1 Câu 3',
    prompt: 'Cho DSLK đơn có hai con trỏ head = NULL, tail = NULL. Duyệt từng phần tử của mảng A: nếu A[i] chẵn thì chèn vào CUỐI (tail), nếu A[i] lẻ thì chèn vào ĐẦU (head). Kẻ bảng trạng thái DSLK và ghi kết quả output khi duyệt từ head đến cuối với:\na) A = {44, 55, 66, 22, 33, 11} (Đề 2022.2)\nb) A = {44, 22, 11, 66, 55, 33} (Đề 2023.1)',
    steps: [
      {
        title: 'Mẹo giải nhanh 5 giây không bao giờ sai',
        html: '<p>• Các số <strong>LẺ</strong> chèn vào ĐẦU → nằm ở nửa đầu danh sách theo <strong>thứ tự ĐẢO NGƯỢC</strong>.<br>• Các số <strong>CHẴN</strong> chèn vào CUỐI → nằm ở nửa sau danh sách theo <strong>thứ tự XUÔI BAN ĐẦU</strong>.</p>'
      },
      {
        title: 'Trace từng bước câu a (A = {44, 55, 66, 22, 33, 11})',
        html: '<p>44(chẵn): 44 → 55(lẻ): 55,44 → 66(chẵn): 55,44,66 → 22(chẵn): 55,44,66,22 → 33(lẻ): 33,55,44,66,22 → 11(lẻ): <strong>11, 33, 55, 44, 66, 22</strong>.</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>a) Đề 2022.2:</strong> <code>output = { 11, 33, 55, 44, 66, 22 }</code>.</p>
      <p><strong>b) Đề 2023.1:</strong> Lẻ (11, 55, 33) đảo ngược thành <code>33, 55, 11</code>; Chẵn (44, 22, 66) giữ nguyên → <code>output = { 33, 55, 11, 44, 22, 66 }</code>.</p>`
  },
  {
    id: 'es-avl-bf-221',
    title: 'Tính hệ số cân bằng (BF) & Xác định nút mất cân bằng AVL',
    topic: 'trees',
    category: 'Cây & BST/AVL',
    source: 'ET2100 2022.1 Câu 18 & Câu 38',
    prompt: 'Cho cây nhị phân sau (Đề 2022.1 Câu 38): Gốc A có con trái B (con trái là C) và con phải D (con trái là E, con phải là F; F có con trái là G; G có con phải là I).\nHãy tính chiều cao h và độ lệch (Balance Factor = h(Left) - h(Right)) của TẤT CẢ các nút, và chỉ rõ những nút nào gây mất cân bằng AVL.',
    visualHtml: `
      <div class="svg-box">
        <svg viewBox="0 0 320 215" width="320" height="215" font-family="Inter, 'Segoe UI', system-ui, sans-serif">
          <g stroke="#4338ca" stroke-width="1.7">
            <line x1="130" y1="28" x2="75" y2="70"/><line x1="130" y1="28" x2="185" y2="70"/>
            <line x1="75" y1="70" x2="40" y2="112"/>
            <line x1="185" y1="70" x2="145" y2="112"/><line x1="185" y1="70" x2="230" y2="112"/>
            <line x1="230" y1="112" x2="195" y2="154"/><line x1="195" y1="154" x2="235" y2="192"/>
          </g>
          <g stroke="#4338ca" stroke-width="1.6" fill="#eef2ff">
            <circle cx="130" cy="28" r="14"/><circle cx="75" cy="70" r="14"/><circle cx="185" cy="70" r="14"/>
            <circle cx="40" cy="112" r="14"/><circle cx="145" cy="112" r="14"/><circle cx="230" cy="112" r="14"/>
            <circle cx="195" cy="154" r="14"/><circle cx="235" cy="192" r="14"/>
          </g>
          <g font-size="11.5" font-weight="800" text-anchor="middle" dominant-baseline="central" fill="#0f172a">
            <text x="130" y="28">A</text><text x="75" y="70">B</text><text x="185" y="70">D</text>
            <text x="40" y="112">C</text><text x="145" y="112">E</text><text x="230" y="112">F</text>
            <text x="195" y="154">G</text><text x="235" y="192">I</text>
          </g>
        </svg>
      </div>`,
    steps: [
      {
        title: 'Bước 1 — Tính chiều cao h từ lá đi ngược lên gốc (lá có h = 1, NULL có h = 0)',
        html: '<p>• Các nút lá C, E, I đều có <code>h = 1</code>, <code>BF = 0</code>.<br>• Nút G (L=0, R=I(1)): <code>h(G) = 2</code>, <code>BF(G) = 0 - 1 = -1</code>.<br>• Nút F (L=G(2), R=0): <code>h(F) = 3</code>, <code>BF(F) = 2 - 0 = +2</code> (Mất cân bằng!).<br>• Nút B (L=C(1), R=0): <code>h(B) = 2</code>, <code>BF(B) = +1</code>.</p>'
      },
      {
        title: 'Bước 2 — Tính tiếp cho D và gốc A',
        html: '<p>• Nút D (L=E(1), R=F(3)): <code>h(D) = 4</code>, <code>BF(D) = 1 - 3 = -2</code> (Mất cân bằng!).<br>• Nút A (L=B(2), R=D(4)): <code>h(A) = 5</code>, <code>BF(A) = 2 - 4 = -2</code> (Mất cân bằng!).</p>'
      }
    ],
    finalAnswerHtml: `
      <table class="dsa-table">
        <thead><tr><th>Nút</th><th>C</th><th>E</th><th>I</th><th>B</th><th>G</th><th>F</th><th>D</th><th>A</th></tr></thead>
        <tbody>
          <tr><th>Chiều cao h</th><td>1</td><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
          <tr><th>BF = h(L) - h(R)</th><td>0</td><td>0</td><td>0</td><td>+1</td><td>-1</td><td class="hl-cell">+2</td><td class="hl-cell">-2</td><td class="hl-cell">-2</td></tr>
        </tbody>
      </table>
      <p><strong>Kết luận:</strong> Có 3 nút vi phạm điều kiện cân bằng AVL (<code>|BF| &gt; 1</code>) là <strong>F (+2), D (-2), A (-2)</strong>. Nút sâu nhất cần xử lý xoay trước là <strong>F</strong> (dạng LR: F → G → I).</p>`
  },
  {
    id: 'es-poly-ll-221',
    title: 'Biểu diễn đa thức bậc N bằng DSLK đơn & Câu lệnh con trỏ C',
    topic: 'storage',
    category: 'Chạy tay bảng/mảng',
    source: 'ET2100 2022.1 Câu 7, 27 & 28',
    prompt: 'a) Một danh sách liên kết đơn biểu diễn đa thức bậc N. Hỏi số node tối đa và tối thiểu của danh sách là bao nhiêu? Minh họa danh sách biểu diễn đa thức P(x) = 3x³ + 4x² + 1.\nb) Viết câu lệnh bằng ngôn ngữ C để: (1) Truy cập giá trị phần tử thứ 3 của DSLK đơn l (giả thiết tồn tại); (2) Kiểm tra node B có đứng trước node A đúng 2 bước trong DSLK đơn không.',
    steps: [
      {
        title: 'Bước 1 — Cấu trúc Node đa thức',
        html: '<p>Mỗi node lưu 3 trường: <code>(heSo, soMu, next)</code>. Ta chỉ cần lưu các số hạng có <strong>hệ số khác 0</strong> (giúp tiết kiệm cực lớn với đa thức thưa kiểu <code>x<sup>100</sup> + 1</code> chỉ cần 2 node!).</p>'
      },
      {
        title: 'Bước 2 — Biểu thức con trỏ C không bị lỗi NULL',
        html: '<p>Phần tử thứ 1 là <code>l</code>, thứ 2 là <code>l->next</code>, thứ 3 là <code>l->next->next</code>. Khi kiểm tra <code>B</code> trước <code>A</code> 2 bước, nhớ kiểm tra <code>B != NULL && B->next != NULL</code> trước khi chấm <code>->next</code>!</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>a) Đa thức bậc N bằng DSLK đơn:</strong></p>
      <ul>
        <li>Số node: tối thiểu <strong>1 node</strong> (VD chỉ có <code>a·x<sup>n</sup></code>), tối đa <strong>N + 1 node</strong> (khi đủ mọi bậc từ N về 0).</li>
        <li>Đa thức <code>3x<sup>3</sup> + 4x<sup>2</sup> + 1</code> (bỏ qua <code>0x<sup>1</sup></code>) cần <strong>3 node</strong>: <code>[3 | 3] → [4 | 2] → [1 | 0] → NULL</code> (hoặc 4 node nếu lưu cả hệ số 0).</li>
      </ul>
      <p><strong>b) Câu lệnh ngôn ngữ C:</strong></p>
      <ul>
        <li>Truy cập giá trị phần tử thứ 3 của danh sách <code>l</code>: <code>l->next->next->data</code></li>
        <li>Kiểm tra <code>B</code> ở trước <code>A</code> 2 vị trí (<code>B → X → A</code>): <code>if (B != NULL &amp;&amp; B->next != NULL &amp;&amp; B->next->next == A)</code> <em>(nếu hiểu "có 2 node nằm giữa B và A" tức <code>B → X → Y → A</code> thì thêm 1 lần <code>->next</code>)</em>.</li>
      </ul>`
  },
  {
    id: 'es-graph-221-q19',
    title: 'Đồ thị 5 đỉnh: Vẽ đồ thị, DFS & Dijkstra từ A đến D, E',
    topic: 'graphs',
    category: 'Đồ thị & Ma trận',
    source: 'ET2100 2022.1 Câu 19, 20 & 36',
    prompt: 'Cho đồ thị vô hướng 5 đỉnh {A, B, C, D, E} biểu diễn bởi ma trận trọng số dưới đây.\na) Liệt kê các cạnh và thứ tự duyệt DFS bắt đầu từ A (ưu tiên chữ cái).\nb) Dùng Dijkstra lập bảng (d, p, k) tìm đường đi ngắn nhất từ A đến D và từ A đến E.',
    visualHtml: `
      <table class="dsa-table">
        <thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr></thead>
        <tbody>
          <tr><th>A</th><td>-</td><td>5</td><td>7</td><td>-</td><td>9</td></tr>
          <tr><th>B</th><td>5</td><td>-</td><td>-</td><td>3</td><td>6</td></tr>
          <tr><th>C</th><td>7</td><td>-</td><td>-</td><td>8</td><td>10</td></tr>
          <tr><th>D</th><td>-</td><td>3</td><td>8</td><td>-</td><td>12</td></tr>
          <tr><th>E</th><td>9</td><td>6</td><td>10</td><td>12</td><td>-</td></tr>
        </tbody>
      </table>`,
    steps: [
      {
        title: 'Bước 1 — Duyệt DFS từ A (ưu tiên bảng chữ cái)',
        html: '<p>Từ A sang B (nhỏ nhất trong B, C, E) → từ B sang D (nhỏ hơn E) → từ D sang C (nhỏ hơn E) → từ C sang E → <strong>A → B → D → C → E</strong>.</p>'
      },
      {
        title: 'Bước 2 — Chạy Dijkstra từ A',
        html: '<p>• Chốt <strong>A (0)</strong>: B = (5, A), C = (7, A), D = ∞, E = (9, A).<br>• Chốt <strong>B (5)</strong>: D = min(∞, 5+3) = <strong>(8, B)</strong>; E = min(9, 5+6) = (9, A) giữ nguyên.<br>• Chốt <strong>C (7)</strong>: D = min(8, 15) = 8; E = min(9, 17) = 9.<br>• Chốt <strong>D (8)</strong>: E = min(9, 20) = 9.<br>• Chốt <strong>E (9)</strong>: Kết thúc!</p>'
      }
    ],
    finalAnswerHtml: `
      <p><strong>a) Thứ tự DFS từ A:</strong> <code>A → B → D → C → E</code>.</p>
      <p><strong>b) Kết quả đường đi ngắn nhất bằng Dijkstra từ A:</strong></p>
      <ul>
        <li>Đến <strong>D</strong>: <code>A → B → D</code>, tổng trọng số = <strong>5 + 3 = 8</strong>.</li>
        <li>Đến <strong>E</strong>: đi thẳng <code>A → E</code>, tổng trọng số = <strong>9</strong> (ngắn hơn <code>A→B→E</code> = 11!).</li>
      </ul>`
  }
];
