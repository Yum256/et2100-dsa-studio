window.DSA_TOPICS = [
  {
    id: 'complexity',
    name: 'Độ phức tạp & Lệnh tích cực',
    short: 'Big-O & Vòng lặp',
    icon: 'complexity',
    desc: 'Phân tích thuật toán, lệnh tích cực, bẫy bước nhảy vòng lặp, hệ thức truy hồi.',
    theoryHtml: `
      <ul>
        <li><strong>5 tính chất giải thuật:</strong> Input, Output, Tính xác định, Tính dừng (hữu hạn), Tính hiệu quả.</li>
        <li><strong>Thứ tự tăng trưởng:</strong> <code>O(1) &lt; O(log n) &lt; O(√n) &lt; O(n) &lt; O(n log n) &lt; O(n<sup>2</sup>) &lt; O(n<sup>3</sup>) &lt; O(2<sup>n</sup>) &lt; O(n!)</code></li>
        <li><strong>Quy tắc tính nhanh:</strong> Chỉ đếm <em>lệnh tích cực</em> (chạy nhiều lần nhất). Lệnh nối tiếp lấy <code>max</code>, vòng lặp lồng nhau lấy <strong>tích</strong> (cẩn thận khi vòng trong phụ thuộc biến ngoài!).</li>
      </ul>
      <table class="dsa-table full-width">
        <thead><tr><th class="left">Dạng vòng lặp / Truy hồi</th><th>Số lần chạy</th><th>Độ phức tạp</th></tr></thead>
        <tbody>
          <tr><td class="left"><code>for (i = 0; i &lt; n; i += c)</code></td><td>n / c</td><td><strong>O(n)</strong></td></tr>
          <tr><td class="left"><code>for (i = n; i &gt; 1; i /= k)</code> (hoặc <code>i *= k</code>)</td><td>log<sub>k</sub>(n)</td><td><strong>O(log n)</strong></td></tr>
          <tr><td class="left"><code>for (i = 1; i * i &lt;= n; i++)</code></td><td>√n</td><td><strong>O(√n)</strong></td></tr>
          <tr><td class="left"><code>for (i=1..n) for (j=i; j&gt;1; j/=2)</code></td><td>Σ log(i)</td><td><strong>O(n log n)</strong></td></tr>
          <tr><td class="left"><code>for (i=1..n; i*=2) for (j=1..i; j++)</code></td><td>1+2+4+...+n = 2n-1</td><td><strong>O(n)</strong> <em>(Bẫy!)</em></td></tr>
          <tr><td class="left"><code>T(n) = 2T(n-1) + 1</code> (Tháp Hà Nội)</td><td>2<sup>n</sup> - 1</td><td><strong>O(2<sup>n</sup>)</strong></td></tr>
          <tr><td class="left"><code>T(n) = 2T(n/2) + O(n)</code> (MergeSort)</td><td>n log n</td><td><strong>O(n log n)</strong></td></tr>
        </tbody>
      </table>
      <div class="callout info">
        <strong>Mẹo Đề 2015 Câu 1:</strong> Nếu vòng lặp trong <code>for (j=0..n)</code> chỉ chạy khi <code>if (i == K)</code> (tối đa 1 lần duy nhất!), tổng độ phức tạp là <strong>O(m + n)</strong>, KHÔNG PHẢI O(m·n)!
      </div>
    `
  },
  {
    id: 'storage',
    name: 'Mảng & Danh sách liên kết',
    short: 'Mảng & DSLK (C)',
    icon: 'storage',
    desc: 'Lưu trữ tuần tự (tính địa chỉ ô nhớ), DSLK đơn/đôi/vòng, con trỏ C (malloc/free, Node**).',
    theoryHtml: `
      <ul>
        <li><strong>Địa chỉ phần tử mảng 1 chiều:</strong> <code>&amp;a[i] = Base + i × sizeof(T)</code>. Với <code>char</code> thì <code>sizeof = 1</code> byte; <code>int</code> thường 4 byte. Hiệu địa chỉ: <code>&amp;a[k] = &amp;a[m] + (k - m) × sizeof(T)</code>.</li>
        <li><strong>Mảng 2 chiều M × N (Row-major trong C):</strong> <code>Addr(A[i][j]) = Base + (i × N + j) × sizeof(T)</code>.</li>
        <li><strong>DSLK đơn vs DSLK đôi vs Vòng:</strong>
          <ul>
            <li>DSLK đơn: truy cập O(n), chèn/xóa đầu <strong>O(1)</strong>; có <code>tail</code> thì chèn cuối <strong>O(1)</strong> (xóa cuối vẫn O(n)).</li>
            <li>DSLK đôi: có cả <code>prev</code> và <code>next</code> → xóa 1 nút khi đã biết con trỏ tới nút đó chỉ tốn <strong>O(1)</strong>!</li>
            <li>DSLK đơn xóa nút <code>X</code> khi <em>không có head</em>: copy <code>X->next->data</code> vào <code>X->data</code> rồi xóa <code>X->next</code> → làm được nếu <strong>X không phải nút cuối</strong>!</li>
          </ul>
        </li>
      </ul>
      <div class="callout">
        <strong>Bẫy con trỏ ngôn ngữ C:</strong> Trong C KHÔNG có tham chiếu <code>Node*&amp; head</code> như C++. Để hàm thay đổi được <code>head</code>, bắt buộc truyền <strong>con trỏ cấp 2 (<code>Node **head</code>)</strong> hoặc <strong>trả về <code>Node*</code></strong> mới! Và luôn dùng <code>malloc()</code> / <code>free()</code> thay cho <code>new</code> / <code>delete</code>.
      </div>
    `
  },
  {
    id: 'linear',
    name: 'Stack, Queue & Biến thể',
    short: 'Stack & Queue',
    icon: 'linear',
    desc: 'LIFO/FIFO, tràn giả & hàng đợi vòng, hàng đợi ưu tiên, đổi cơ số, biểu thức hậu tố.',
    theoryHtml: `
      <ul>
        <li><strong>Ngăn xếp (Stack — LIFO):</strong> Vào sau ra trước, thao tác ở 1 đầu <code>top</code>. Ứng dụng: đổi cơ số, kiểm tra ngoặc, chuyển Trung tố → Hậu tố, tính Hậu tố, khử đệ quy, cơ chế <strong>Back/Forward trình duyệt</strong>, DFS.</li>
        <li><strong>Hàng đợi (Queue — FIFO):</strong> Vào trước ra trước, thêm ở <code>rear</code> (enQueue), lấy ở <code>front</code> (deQueue). Ứng dụng: BFS, lập lịch CPU, bộ đệm.</li>
        <li><strong>Hàng đợi vòng (Circular Queue):</strong> Khắc phục <em>tràn giả</em> của mảng thẳng bằng công thức <code>(rear + 1) % MAX</code>.</li>
        <li><strong>Hàng đợi ưu tiên (Priority Queue):</strong> Lấy phần tử có độ ưu tiên cao nhất (VD: <em>bệnh nhân cấp cứu</em>). Cài đặt tốt nhất bằng <strong>Heap</strong> (O(log n)).</li>
        <li><strong>Chú ý giới hạn sức chứa N:</strong> Khi Stack hoặc Queue kích thước <code>N</code> đã đầy, lệnh <code>Push</code> / <code>enQueue</code> tiếp theo sẽ bị từ chối (không ghi đè!).</li>
        <li><strong>Quy tắc tính Hậu tố (Postfix):</strong> Gặp toán hạng → Push; gặp toán tử <code>op</code> → Pop phải <code>b</code>, Pop trái <code>a</code>, tính <code>a op b</code> rồi Push lại.</li>
      </ul>
    `
  },
  {
    id: 'recursion',
    name: 'Đệ quy & Khử đệ quy',
    short: 'Đệ quy',
    icon: 'recursion',
    desc: 'Trường hợp cơ sở, truy vết cây gọi hàm đệ quy, đếm số lời gọi hàm, khử bằng vòng lặp / Stack.',
    theoryHtml: `
      <ul>
        <li><strong>Trường hợp cơ sở (Base case):</strong> Bắt buộc phải có để bảo đảm tiến trình dừng, tránh gọi vô hạn gây tràn Stack (Stack Overflow).</li>
        <li><strong>Độ phức tạp không gian của đệ quy:</strong> Bằng <em>chiều sâu tối đa</em> của Call Stack (VD: Fibonacci ngây thơ có thời gian O(2<sup>n</sup>) nhưng không gian chỉ O(n)).</li>
        <li><strong>Khử đệ quy:</strong> Đệ quy đuôi/tuyến tính → dùng vòng lặp (giảm không gian về O(1)). Đệ quy đa nhánh → dùng Stack tường minh.</li>
        <li><strong>Đếm số lần gọi hàm:</strong> Với <code>f(n)</code> gọi 2 lần <code>f(n-1)</code> dừng tại <code>n &lt;= 1</code>, số lần gọi là cây nhị phân đầy đủ cao <code>n</code>: <strong>2<sup>n</sup> - 1</strong> lần (với n=4 là 15 lần!).</li>
      </ul>
    `
  },
  {
    id: 'trees',
    name: 'Cây, BST, AVL & Cây tổng quát',
    short: 'Cây, BST & AVL',
    icon: 'trees',
    desc: 'Duyệt NLR/LNR/LRN, cây hoàn chỉnh, BST (chèn/xóa 3 TH), cân bằng AVL (LL/RR/LR/RL), cây TQ→NP.',
    theoryHtml: `
      <ul>
        <li><strong>Cây nhị phân đầy đủ:</strong> Mỗi nút trong có đủ 2 con, các lá cùng mức (cao <code>h</code> có 2<sup>h</sup> - 1 nút; ngược lại 15 nút → độ cao nhỏ nhất là 4 nếu gốc mức 1, hoặc 3 nếu gốc mức 0).</li>
        <li><strong>Cây nhị phân hoàn chỉnh:</strong> Đầy đủ đến mức <code>h-1</code>, mức <code>h</code> dồn hết về bên trái. Khi chèn mảng vào cây hoàn chỉnh: nút <code>i</code> (0-indexed) có con trái <code>2i+1</code>, con phải <code>2i+2</code>.</li>
        <li><strong>3 thứ tự duyệt:</strong> Trước <code>N-L-R</code> (Pre), Giữa <code>L-N-R</code> (In — trên BST ra dãy <strong>tăng dần</strong>!), Sau <code>L-R-N</code> (Post).</li>
        <li><strong>Xóa nút trên BST:</strong> 0 con (xóa thẳng), 1 con (nối cha với con duy nhất), <strong>2 con</strong> (thay bằng <em>trái nhất cây con phải</em> hoặc <em>phải nhất cây con trái</em> rồi xóa nút thế mạng). Trung bình O(log n), xấu nhất O(n).</li>
        <li><strong>Cây AVL:</strong> Là BST có <code>|h(Left) - h(Right)| &lt;= 1</code> ở mọi nút → tìm/chèn/xóa luôn <strong>O(log n)</strong> kể cả xấu nhất!
          <ul>
            <li>Lệch Trái-Trái (LL) → Xoay phải đơn. Lệch Phải-Phải (RR) → Xoay trái đơn.</li>
            <li>Lệch Trái-Phải (LR) → Xoay trái con trái rồi xoay phải gốc. Lệch Phải-Trái (RL) → Xoay phải con phải rồi xoay trái gốc.</li>
          </ul>
        </li>
        <li><strong>Cây tổng quát cấp d:</strong> Cài trực tiếp cần <code>d + 1</code> thành phần/nút. Chuyển sang Cây nhị phân: <strong>Con đầu tiên → Con trái</strong>, <strong>Em kế cận → Con phải</strong>.</li>
      </ul>
    `
  },
  {
    id: 'heap',
    name: 'Heap & Vun đống',
    short: 'Heap & Vun đống',
    icon: 'heap',
    desc: 'Max-Heap, Min-Heap, chỉ số mảng 1-indexed/0-indexed, Build-Heap từ ⌊n/2⌋ về 1.',
    theoryHtml: `
      <ul>
        <li><strong>Định nghĩa:</strong> Là <em>cây nhị phân hoàn chỉnh</em> thỏa tính chất đống (Max-Heap: Cha ≥ Con; Min-Heap: Cha ≤ Con).</li>
        <li><strong>Công thức mảng (đánh số 1..n):</strong> Cha = <code>⌊i/2⌋</code>, Con trái = <code>2i</code>, Con phải = <code>2i + 1</code>. Nút nhánh lớn nhất = <code>⌊n/2⌋</code>; các nút từ <code>⌊n/2⌋ + 1 .. n</code> là nút lá (đã là đống sẵn).</li>
        <li><strong>Công thức mảng (đánh số 0..n-1 trong C):</strong> Cha = <code>(i-1)/2</code>, Con trái = <code>2i + 1</code>, Con phải = <code>2i + 2</code>. Nút nhánh lớn nhất = <code>n/2 - 1</code>.</li>
        <li><strong>Thao tác Build-Heap:</strong> Gọi <code>heapify</code> từ nút nhánh lớn nhất ngược về gốc → tổng độ phức tạp chỉ là <strong>O(n)</strong>!</li>
        <li><strong>Tìm kiếm phần tử bất kỳ trên Heap:</strong> Xấu nhất tốn <strong>O(n)</strong> (vì Heap chỉ đảm bảo quan hệ cha-con, không phân trái/phải như BST).</li>
      </ul>
    `
  },
  {
    id: 'sorting',
    name: 'Các giải thuật Sắp xếp',
    short: 'Sắp xếp',
    icon: 'sorting',
    desc: '4 thuật toán cơ bản (có code C) + Quick/Partition (chốt đầu & cuối), Merge, Heap Sort.',
    theoryHtml: `
      <table class="dsa-table full-width">
        <thead><tr><th class="left">Thuật toán</th><th>Tốt nhất</th><th>TB</th><th>Xấu nhất</th><th>Bộ nhớ phụ</th><th>Ổn định</th></tr></thead>
        <tbody>
          <tr><td class="left"><strong>Insertion Sort</strong> (Chèn)</td><td><strong>O(n)</strong></td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(1)</td><td>Có</td></tr>
          <tr><td class="left"><strong>Selection Sort</strong> (Chọn)</td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(1)</td><td>Không</td></tr>
          <tr><td class="left"><strong>Bubble Sort</strong> (Nổi bọt gốc)</td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(1)</td><td>Có</td></tr>
          <tr><td class="left"><strong>Improved Bubble</strong> (Cờ swapped)</td><td><strong>O(n)</strong></td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(1)</td><td>Có</td></tr>
          <tr><td class="left"><strong>Quick / Partition Sort</strong></td><td>O(n log n)</td><td>O(n log n)</td><td><strong>O(n<sup>2</sup>)</strong></td><td>O(log n)</td><td>Không</td></tr>
          <tr><td class="left"><strong>Merge Sort</strong> (Trộn)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td><strong>O(n)</strong></td><td>Có</td></tr>
          <tr><td class="left"><strong>Heap Sort</strong> (Vun đống)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>Không</td></tr>
        </tbody>
      </table>
      <div class="callout teal">
        <strong>Quy ước chạy tay chuẩn ET2100 Bách Khoa:</strong><br>
        • <strong>Partition Sort (chốt đầu):</strong> Chọn <code>pivot = a[0]</code>, <code>i</code> chạy trái→phải tìm <code>&gt; pivot</code>, <code>j</code> chạy phải→trái tìm <code>&lt;= pivot</code>, đổi <code>a[i]</code> &amp; <code>a[j]</code>; khi <code>i &gt; j</code> đổi <code>pivot</code> với <code>a[j]</code>.<br>
        • <strong>Bubble Sort (slide ET2100):</strong> Thường quét từ <em>phải sang trái</em> để đẩy phần tử <em>nhỏ nhất về đầu</em> (luôn đọc kỹ đề xem hướng quét!).<br>
        • <strong>Dãy gần như đã sắp xếp:</strong> <strong>Insertion Sort</strong> chạy nhanh nhất (xấp xỉ O(n)).
      </div>
    `
  },
  {
    id: 'searching',
    name: 'Tìm kiếm & Hàm băm',
    short: 'Tìm kiếm & Băm',
    icon: 'searching',
    desc: 'Tìm tuần tự, tìm nhị phân (đếm phép so sánh & mid), bảng băm H(k) = k mod m & xử lý đụng độ.',
    theoryHtml: `
      <ul>
        <li><strong>Tìm kiếm tuần tự:</strong> Mảng bất kỳ, Best O(1), TB/Worst <strong>O(n)</strong>. Hiệu quả hơn Binary Search khi mảng <em>rất ít phần tử</em> hoặc chưa sắp xếp.</li>
        <li><strong>Tìm kiếm nhị phân:</strong> Bắt buộc <strong>mảng đã sắp xếp</strong> (lưu trữ tuần tự). Lưu ý: trên <em>DSLK đơn đã sắp xếp</em> không truy cập O(1) theo chỉ số được nên tìm kiếm vẫn là <strong>O(n)</strong>!</li>
        <li><strong>Công thức mid:</strong> <code>mid = (left + right) / 2</code> (chia lấy phần nguyên).</li>
        <li><strong>Hàm băm (Hash Table):</strong> <code>H(k) = k mod m</code>. Tìm kiếm trung bình <strong>O(1)</strong>, xấu nhất O(n). Đụng độ khi <code>k1 ≠ k2</code> mà <code>H(k1) == H(k2)</code>.</li>
        <li><strong>Xử lý đụng độ:</strong>
          <ul>
            <li><em>Nối kết trực tiếp (Separate Chaining):</em> Mỗi ô là 1 DSLK.</li>
            <li><em>Địa chỉ mở — Dò tuyến tính:</em> <code>H<sub>i</sub>(k) = (H(k) + i) mod m</code>.</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    id: 'graphs',
    name: 'Đồ thị (Mô tả & Lập bảng)',
    short: 'Đồ thị',
    icon: 'graphs',
    desc: 'Ma trận kề/trọng số, danh sách kề, BFS/DFS, Kruskal/Prim, Topo, Warshall P, Aᵈ, Dijkstra (d,p,k).',
    theoryHtml: `
      <ul>
        <li><strong>Lưu trữ đồ thị:</strong> Ma trận kề (O(V<sup>2</sup>), kiểm tra cạnh O(1)), Ma trận trọng số (đồ thị có trọng số), Danh sách kề (O(V+E), tối ưu cho <strong>đồ thị thưa</strong>, kiểm tra cạnh O(V)).</li>
        <li><strong>BFS vs DFS:</strong> BFS dùng <strong>Queue</strong> (loang theo lớp, tìm đường ít cạnh nhất), DFS dùng <strong>Stack/Đệ quy</strong> (đi sâu hết nhánh). Đều O(V+E) với danh sách kề, O(V<sup>2</sup>) với ma trận kề.</li>
        <li><strong>Cây khung cực tiểu (MST — n-1 cạnh):</strong> <strong>Kruskal</strong> sắp cạnh tăng dần, thêm nếu không tạo chu trình; <strong>Prim</strong> mở rộng dần từ 1 đỉnh bằng cạnh nhỏ nhất nối trong-ngoài.</li>
        <li><strong>Sắp xếp Topo (chỉ cho DAG — có hướng không chu trình):</strong> Thuật toán Kahn xóa dần đỉnh có bán bậc vào <code>deg<sup>-</sup> = 0</code>.</li>
        <li><strong>Ma trận đường đi P (Warshall):</strong> Ở bước <code>k = 1..n</code>, dòng nào có cột <code>k</code> bằng 1 thì lấy <code>Dòng i = Dòng i OR Dòng k</code>. Có đường từ i→j ↔ <code>P[i][j] == 1</code>.</li>
        <li><strong>Đường đi độ dài d:</strong> Tính lũy thừa ma trận kề <code>A<sup>d</sup></code>; có đường độ dài d từ i→j ↔ <code>A<sup>d</sup>[i][j] &gt; 0</code> (nhân thường cho ra đúng <em>số lượng</em> đường đi độ dài d!).</li>
        <li><strong>Dijkstra bảng chuẩn ET2100 <code>(d, p, k)</code>:</strong> Trọng số không âm. Mỗi bước chọn đỉnh có <code>k = F</code> và <code>d</code> nhỏ nhất → đổi thành <code>k = T</code> rồi cập nhật các đỉnh kề có <code>k = F</code> nếu <code>d[u] + w(u,v) &lt; d[v]</code>.</li>
      </ul>
    `
  }
];
