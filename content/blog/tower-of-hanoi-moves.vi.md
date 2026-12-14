---
title: Tháp Hà Nội online: lời giải trò chơi, thuật toán và vì sao cần 2ⁿ − 1 nước đi
seoTitle: Tháp Hà Nội online: lời giải, thuật toán, 2ⁿ − 1 nước
date: 2026-12-14
updated: 2026-12-15
description: Tháp Hà Nội online với bản đồ mọi vị trí, lời giải từng bước, thuật toán đệ quy và số nước đi tối thiểu cho 3, 4, 5 và 64 vòng, kèm chứng minh 2ⁿ − 1.
tags: Tháp Hà Nội, trò chơi trí tuệ, toán học, đệ quy, đồ thị Cayley
category: research
layout: wide
math: true
mentions: Tháp Hà Nội, Tháp Hà Nội online, trò chơi Tháp Hà Nội, lời giải Tháp Hà Nội, thuật toán Tháp Hà Nội, số bước tối thiểu Tháp Hà Nội, Édouard Lucas, truyền thuyết 64 đĩa, đệ quy, 2^n − 1, hệ nhị phân, tam giác Sierpiński, đồ thị trạng thái, đường kính đồ thị, thuật toán Frame–Stewart, People's Proof
toc: answer=Trả lời | play=Online | solve=Từng bước | binary=Nhị phân | why=Vì sao 2ⁿ − 1 | map=Bản đồ vị trí | four=Bốn cọc | legend=Truyền thuyết | faq=Câu hỏi | next=Đọc tiếp
---

Trò chơi Tháp Hà Nội với n vòng cần ít nhất 2ⁿ − 1 nước đi: 3 vòng cần 7, 4 vòng cần 15, 5 vòng cần 31, 8 vòng cần 255. Muốn chuyển vòng lớn nhất thì mọi vòng còn lại phải nằm ở cọc thứ ba, nên mỗi vòng mới làm công việc tăng gấp đôi và thêm một nước.

<b-post series="kto">
<b-cta href="/peoples-proof/#vi" k="Bài toán mở · People's Proof" t="Cùng các nhà toán học giải một bài toán chưa có lời giải, qua tác tử AI của riêng bạn" icon="users">Bài toán do các nhà toán học của dự án CayleyPy đặt ra, cũng là nhóm đã dạy mạng nơ-ron giải khối Rubik 4×4×4 và 5×5×5: cách xếp rối nhất của một hàng 16 lá bài cần bao nhiêu nước đi, 134 hay 135? Chưa ai biết. Tác tử của bạn tính toán, còn một chương trình kiểm tra mọi kết quả nó mang về.</b-cta>
<b-chapter id="answer" icon="help-circle" title="Trả lời: Tháp Hà Nội cần bao nhiêu nước đi">
  <b-why>Số nước đi tối thiểu cho tháp n vòng là 2ⁿ − 1. Không thể ít hơn<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “The minimum number of moves required to solve a Tower of Hanoi puzzle is 2^n − 1” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  Tháp Hà Nội gồm ba cọc và một chồng vòng có kích thước khác nhau ở cọc bên trái. Cần chuyển các vòng sang cọc bên phải theo ba luật:

  <b-steps round>
    <step t="Mỗi nước một vòng">Chỉ được lấy vòng trên cùng của một cọc.</step>
    <step t="Nhỏ trên lớn">Vòng được đặt lên cọc trống hoặc lên vòng lớn hơn nó.</step>
    <step t="Mục tiêu">Cả tháp, giữ nguyên thứ tự, nằm ở cọc bên phải.</step>
  </b-steps>

  Số nước đi $2^n - 1$ tăng rất nhanh: mỗi vòng mới làm nó gấp đôi. Biểu đồ cho thấy điều này qua độ dài các thanh: từ 3 đến 8 vòng, mỗi thanh dài gấp đôi thanh trước, cộng thêm một nước.

  <b-art names="tower-of-hanoi-moves/answer" wide/>
  <b-cap>Số nước đi tối thiểu. Đến 8 vòng các thanh cùng một tỉ lệ; 10 và 64 vòng không vừa tỉ lệ đó.</b-cap>

  Trò chơi do nhà toán học Pháp <a href="https://vi.wikipedia.org/wiki/%C3%89douard_Lucas" target="_blank" rel="noopener">Édouard Lucas</a> nghĩ ra và phát hành năm 1883. Con số 64 trên biểu đồ lấy từ truyền thuyết ông kèm theo trò chơi; truyền thuyết được kể ở cuối bài.
</b-chapter>

<b-chapter id="play" icon="play" title="Tháp Hà Nội online: mô hình và bản đồ mọi vị trí">
  <b-why>Công thức dễ cảm nhận hơn khi tự tay thử. Bên trái mô hình là tháp: bấm vào cọc muốn lấy vòng, rồi bấm vào cọc muốn đặt vòng. Bên phải là bản đồ mọi vị trí của tháp: chấm cam là chỗ bạn đang đứng, đường xanh là đường bạn đã đi, vòng tròn xanh là mục tiêu.</b-why>

  <b-embed-frame src="/hanoi/?lang=vi" title="Tháp Hà Nội online với bản đồ mọi vị trí" ratio="16/10"/>
  <b-cap>Mô hình cũng mở được ở trang riêng: <a href="/hanoi/?lang=vi">Tháp Hà Nội online với bản đồ vị trí</a>. Nút “Gợi ý một nước” đi một nước theo đường ngắn nhất từ vị trí hiện tại.</b-cap>

  Dưới tháp, mô hình hiện ba con số: “nước đã đi”, “ít nhất có thể” và “đến đích nếu không sai”. Con số thứ nhất và thứ ba cho biết một nước có thừa hay không. Khi chưa sai, tổng của chúng bằng $2^n - 1$: mỗi nước đã đi rút ngắn khoảng cách đến đích một nước. Một nước thừa làm tổng tăng lên:

  <b-table>
    <table><thead>
    <tr><th>Nước vừa đi</th><th>Số “đến đích nếu không sai” thay đổi thế nào</th><th>Tổng “đã đi + đến đích” thay đổi thế nào</th></tr>
    </thead><tbody>
    <tr><td>theo đường ngắn nhất</td><td>giảm 1</td><td>không đổi</td></tr>
    <tr><td>sang ngang</td><td>không đổi</td><td>tăng 1</td></tr>
    <tr><td>lùi lại</td><td>tăng 1</td><td>tăng 2</td></tr>
    </tbody></table>
  </b-table>

  Vì vậy tổng số nước của mọi ván là $2^n - 1$ cộng số nước sang ngang cộng hai lần số nước lùi lại. Trên bản đồ bên phải, nước thừa hiện ra ngay: đường xanh rời khỏi cạnh của tam giác lớn rồi quay lại.
</b-chapter>

<b-chapter id="solve" icon="list-check" title="Lời giải từng bước: ba vòng trong 7 nước">
  <b-why>Nếu đi hết tháp vài lần bằng nút “Gợi ý một nước”, bạn sẽ thấy một quy luật: vòng nhỏ nhất cứ cách một nước lại đi một lần, luôn theo cùng một chiều quanh các cọc, và giữa các nước của nó có đúng một nước hợp lệ khác.</b-why>

  <b-art names="tower-of-hanoi-moves/solve3" wide/>
  <b-cap>Tám vị trí liên tiếp: từ mọi vòng ở cọc trái đến mọi vòng ở cọc phải. Vòng vừa được chuyển tô màu xanh.</b-cap>

  Quy luật này là một cách giải trò chơi có thể học trong một phút:

  <b-steps round>
    <step t="Nước lẻ">Vòng nhỏ nhất chuyển sang cọc kế tiếp. Với số vòng lẻ, nó đi vòng từ trái sang phải (trái sang phải, phải về giữa, giữa về trái); với số vòng chẵn, theo chiều ngược lại.</step>
    <step t="Nước chẵn">Đi nước duy nhất không chạm vào vòng nhỏ nhất: trong hai vòng trên cùng còn lại, đặt vòng nhỏ hơn lên vòng lớn hơn hoặc lên cọc trống.</step>
    <step t="Kết thúc">Sau 2ⁿ − 1 nước, tháp nằm ở cọc phải.</step>
  </b-steps>

  Lỗi hay gặp nhất là ở nước đầu tiên: đặt vòng nhỏ lên cọc phải, nơi cả tháp phải đến. Với số vòng chẵn đó là đường vòng: với bốn vòng, vòng đầu tiên đi sang cọc giữa.

  **Một chương trình sáu dòng cho ra đúng thứ tự nước đi ấy.** Nó làm việc khác với luật “vòng nhỏ đi vòng quanh”: nó chuyển tháp thông qua cùng bài toán với ít hơn một vòng. Kỹ thuật này gọi là đệ quy.

  <b-codebox title="Tháp Hà Nội bằng Python" copy>
    def hanoi(n, src, dst, via):
        if n == 0:
            return []
        return (hanoi(n - 1, src, via, dst)
                + [(src, dst)]
                + hanoi(n - 1, via, dst, src))

    moves = hanoi(3, "A", "C", "B")
    print(len(moves), moves)
  </b-codebox>

  Trong chương trình, các cọc là chữ cái: A bên trái, B ở giữa, C bên phải. Lời gọi `hanoi(3, "A", "C", "B")` nghĩa là “chuyển ba vòng từ cọc `A` sang cọc `C`, dùng `B` làm cọc trung gian”. Chương trình in ra số nước đi và chính các nước đó, đúng bảy nước như trong hình trước:

  <b-codebox title="Chương trình in ra">
    7 [('A', 'C'), ('A', 'B'), ('C', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('A', 'C')]
  </b-codebox>

  Vì sao ba dòng trong hàm cho ra đúng bảy nước này sẽ rõ nếu vẽ mỗi lần gọi hàm thành một khung:

  <b-art names="tower-of-hanoi-moves/nest" wide/>
  <b-cap>Khung lớn là cả tháp; các khung nhỏ là cùng nhiệm vụ cho hai vòng và cho một vòng. Màu cam là nước đi của vòng lớn nhất. Phía dưới là 7 nước theo thứ tự.</b-cap>

  Mỗi khung giải cùng nhiệm vụ như cả tháp: chuyển các vòng trên sang cọc trung gian, chuyển vòng dưới cùng đến đích, rồi đặt các vòng trên trở lại lên trên. Trong khung ba vòng có hai khung hai vòng, trong mỗi khung đó có hai khung một vòng. Khung một vòng chỉ là một nước, và việc lồng nhau dừng ở đó; trong chương trình, dòng `if n == 0` làm việc này.
</b-chapter>

<b-chapter id="binary" icon="code" title="Đếm nhị phân: số thứ tự của nước đi cho biết vòng nào cần chuyển">
  <b-why>Có cách thứ ba để tìm nước tiếp theo, không cần chương trình và không cần luật vòng nhỏ. Viết số thứ tự của nước đi ở hệ nhị phân: số chữ số 0 ở cuối cho biết vòng nào được chuyển, đếm từ vòng nhỏ nhất<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “the ordinal of the disk to be moved during move m is the number of times m can be divided by 2” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/binary" wide/>
  <b-cap>Bảy nước của tháp ba vòng. Không có số 0 ở cuối: vòng nhỏ đi; một số 0: vòng giữa; hai số 0: vòng lớn.</b-cap>

  Số chữ số 0 ở cuối số nhị phân là số lần số thứ tự của nước đi chia hết cho 2. Số lẻ không chia hết cho 2 lần nào, nên ở các nước lẻ luôn là vòng nhỏ nhất đi: đúng luật trong lời giải từng bước. Vòng lớn nhất chỉ đi một lần, ở nước $2^{n-1}$, đúng giữa lời giải; trong hình các khung, đó là ô màu cam ở chính giữa.
</b-chapter>

<b-chapter id="why" icon="refresh-cw" title="Thuật toán đệ quy: vì sao cần đúng 2ⁿ − 1 nước đi">
  <b-why>Các khung từ chương trình cũng cho một chứng minh của công thức. Gọi T(n) là số nước đi ít nhất cho tháp n vòng. Các bước 1–4 đếm số nước của lời giải theo khung; bước 5 chứng minh không lời giải nào khác ngắn hơn.</b-why>

  **Bước 1. Một vòng.** Tháp một vòng cần một nước:

  $$T(1) = 1$$

  <b-art names="tower-of-hanoi-moves/fBase" wide/>

  **Bước 2. Tháp n vòng.** Vòng lớn nhất chỉ chuyển được khi mọi vòng khác nằm ở cọc thứ ba. Vì vậy lời giải chuyển n − 1 vòng, rồi vòng lớn nhất, rồi lại n − 1 vòng:

  $$T(n) = T(n-1) + 1 + T(n-1) = 2\,T(n-1) + 1$$

  <b-art names="tower-of-hanoi-moves/why" wide/>
  <b-cap>Vị trí đầu và ba giai đoạn của lời giải: n − 1 vòng sang cọc giữa, vòng lớn nhất sang phải, n − 1 vòng đặt lên trên.</b-cap>

  **Bước 3. Gấp đôi.** Phần “+ 1” ở bước 2 gây vướng. Cộng 1 vào hai vế thì nó chui vào trong ngoặc:

  $$T(n) + 1 = 2\,\bigl(T(n-1) + 1\bigr)$$

  Vậy số $T(n) + 1$ gấp đôi đúng với mỗi vòng mới. Trong hình đó là các cột: phần xanh là số nước, dải cam ở đáy là số một được cộng thêm.

  <b-art names="tower-of-hanoi-moves/fDouble" wide/>

  **Bước 4. Công thức.** Với một vòng, $T(1) + 1 = 2$. Gấp đôi thêm $n - 1$ lần, số này thành $2^n$. Trừ đi một:

  $$T(n) = 2^n - 1$$

  <b-art names="tower-of-hanoi-moves/fClose" wide/>

  **Bước 5. Không thể ít hơn.** Các bước 1–4 đếm số nước của một lời giải, và lời giải khác có thể ngắn hơn. Điều đó không xảy ra: trong mọi lời giải, vòng lớn nhất đi ít nhất một lần. Trước nước đầu tiên của nó, các vòng khác phải sang cọc thứ ba, và sau nước cuối cùng của nó, chúng phải quay lại nằm trên nó. Mỗi lần chuyển như vậy là cùng bài toán cho n − 1 vòng, nên:

  $$T(n) \ge T(n-1) + 1 + T(n-1)$$

  <b-art names="tower-of-hanoi-moves/fLower" wide/>

  Vế phải chính là công thức ở bước 2, nên lời giải theo khung là ngắn nhất có thể.
</b-chapter>

<b-chapter id="map" icon="grid" title="Bản đồ mọi vị trí: tam giác Sierpiński">
  <b-why>Lời giải theo khung là một con đường từ đầu đến cuối. Muốn thấy mọi con đường cùng lúc thì cần một bản đồ: mỗi vị trí của tháp là một chấm, mỗi nước đi là một đường nối hai chấm. Với tháp ba vòng, bản đồ có 27 chấm và 39 đường.</b-why>

  <b-art names="tower-of-hanoi-moves/graph" wide/>
  <b-cap>Cả 27 vị trí của tháp ba vòng. Màu xanh là lời giải 7 nước, từ mọi vòng bên trái đến mọi vòng bên phải.</b-cap>

  Có đúng 27 chấm vì mỗi vòng có thể nằm ở bất kỳ cọc nào trong ba cọc, còn thứ tự trên một cọc luôn như nhau, vòng lớn nhất ở dưới: $3 \cdot 3 \cdot 3 = 27$, và $3^n$ với n vòng. Ba góc của bản đồ là các vị trí mọi vòng nằm trên một cọc. Mỗi tam giác góc là cùng bản đồ ấy cho tháp ít hơn một vòng: nó chứa mọi vị trí mà vòng lớn nhất nằm yên trên cùng một cọc. Càng thêm vòng, hình càng giống tam giác Sierpiński, một fractal mà mỗi góc lặp lại cả hình<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “As more disks are added, the graph representation of the game will resemble a fractal figure, the Sierpiński triangle” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.

  Các nhà toán học gọi bản đồ như vậy là đồ thị trạng thái. Đường dài nhất trong số các đường ngắn nhất giữa hai chấm của nó gọi là đường kính: số nước luôn đủ để đi từ một vị trí bất kỳ đến một vị trí bất kỳ khác. Với tháp ba cọc, đường kính đã biết là $2^n - 1$, và lời giải trò chơi là một đường có đúng độ dài đó, dọc theo một cạnh của tam giác lớn<b-proof href="https://en.wikipedia.org/wiki/Hanoi_graph" quote="Wikipedia: “The diameter of these graphs, and the length of the solution to the standard form of the Tower of Hanoi puzzle … is 2^n − 1” — en.wikipedia.org/wiki/Hanoi_graph"/>.
</b-chapter>

<b-chapter id="four" icon="target" title="Bốn cọc: câu trả lời mất 73 năm, và một câu hỏi vẫn còn mở">
  <b-why>Với ba cọc, cả hai câu hỏi đã khép lại: cần bao nhiêu nước để chuyển tháp, và đường kính của bản đồ là bao nhiêu. Thêm cọc thứ tư thì câu hỏi thứ hai vẫn chưa có lời đáp<b-proof href="https://en.wikipedia.org/wiki/Hanoi_graph" quote="Wikipedia: “What is the diameter of the graphs H^k_n for k > 3?” — en.wikipedia.org/wiki/Hanoi_graph"/>.</b-why>

  <b-art names="tower-of-hanoi-moves/pegs4" wide/>
  <b-cap>Bên trái, ba cọc: cả hai câu trả lời đã biết. Bên phải, bốn cọc: đã biết cách chuyển tháp nhanh nhất, chưa biết cặp vị trí xa nhau nhất.</b-cap>

  Với bốn cọc, tháp được chuyển nhanh hơn nhiều: 15 vòng chỉ cần 129 nước thay vì 32 767<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “the optimal solution for the 15-disk and 4-peg case as 129 steps” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>. Hai nhà toán học <a href="https://mathgenealogy.org/id.php?id=15590" target="_blank" rel="noopener">James Frame</a> và <a href="https://en.wikipedia.org/wiki/Bonnie_Stewart" target="_blank" rel="noopener">Bonnie Stewart</a> <a href="https://doi.org/10.2307/2304268" target="_blank" rel="noopener">đề xuất cách cho ra những con số này năm 1941</a>, nhưng mãi đến năm 2014 <a href="https://www.imo.universite-paris-saclay.fr/~bousch/" target="_blank" rel="noopener">Thierry Bousch</a> mới chứng minh không có cách nào nhanh hơn: <a href="https://doi.org/10.36045/bbms/1420071861" target="_blank" rel="noopener">bài báo «La quatrième tour de Hanoï» của ông</a>, bằng tiếng Pháp, đọc được miễn phí. Với năm cọc trở lên, cách ấy chỉ được cho là tốt nhất; chưa có chứng minh.

  Câu hỏi về đường kính, cặp vị trí xa nhau nhất, vẫn mở với bốn cọc. Bạn có thể làm một câu hỏi mở tương tự ngay bây giờ: một hàng lá bài với ba nước đi được phép (đổi chỗ hai lá đầu, đổi chỗ từng cặp kề nhau bắt đầu từ lá thứ nhất hoặc lá thứ hai) cũng có bản đồ vị trí, và với 16 lá, đường kính của nó chưa biết: 134 hay 135 nước. Nếu bạn muốn cùng tác tử AI của mình làm bài toán như vậy, hãy tham gia dự án <a href="/peoples-proof/#vi">People's Proof</a>; bản đồ các cách xếp nằm ở <a href="/cayley-graph/">đồ thị của trò chơi hàng lá bài</a>.
</b-chapter>

<b-chapter id="legend" icon="flag" title="Truyền thuyết về 64 vòng vàng">
  <b-why>Con số 64 trên biểu đồ ở đầu bài đến từ truyền thuyết Lucas kèm theo trò chơi. Trong một ngôi đền ở Benares, các tu sĩ Bà-la-môn chuyển “Tháp thiêng của Brahma” gồm 64 vòng vàng, và khi họ xong, thế giới sẽ tận diệt<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “Brahmins at a temple in Benares … the 'Sacred Tower of Brahma', consisting of 64 golden disks” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.</b-why>

  Theo công thức, họ cần $2^{64} - 1$ nước, hơn 18 tỉ tỉ. Dù không sai nước nào và mỗi giây một nước, việc này mất khoảng 585 tỉ năm, gần gấp 42 lần tuổi hiện nay của vũ trụ<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “would be 2^64 − 1 seconds or 585 billion years … roughly 42 times the estimated current age of the universe” — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.

  <b-art names="tower-of-hanoi-moves/legend64" wide/>
  <b-cap>Vũ trụ khoảng 13,8 tỉ năm tuổi. Chuyển tháp 64 vòng với tốc độ mỗi giây một nước mất lâu hơn 42 lần.</b-cap>

  Truyền thuyết có nhiều dị bản: tu viện thay cho đền, nhà sư thay cho tu sĩ Bà-la-môn, và đôi khi tu viện được đặt ở Hà Nội. Tên trò chơi gợi đến thủ đô của Việt Nam ngày nay. Lucas phát hành trò chơi dưới tên khác, như thể nó do “N. Claus de Siam” tìm ra, một cách đảo chữ của “Lucas d'Amiens”, tức Lucas ở Amiens<b-proof href="https://en.wikipedia.org/wiki/Tower_of_Hanoi" quote="Wikipedia: “N. Claus (de Siam)” (an anagram of “Lucas d'Amiens”) — en.wikipedia.org/wiki/Tower_of_Hanoi"/>.
</b-chapter>
<b-chapter id="faq" icon="chat" title="Câu hỏi thường gặp">
  <b-faq-cards>
    <q t="Tháp Hà Nội cần ít nhất bao nhiêu nước đi?">Với n vòng là 2ⁿ − 1: 3 vòng cần 7 nước, 4 vòng cần 15, 5 vòng cần 31, 6 vòng cần 63, 7 vòng cần 127, 8 vòng cần 255. Không thể ít hơn.</q>
    <q t="Giải Tháp Hà Nội thế nào?">Ở nước lẻ, chuyển vòng nhỏ nhất sang cọc kế tiếp theo vòng tròn; ở nước chẵn, đi nước hợp lệ duy nhất còn lại. Sau 2ⁿ − 1 nước, tháp nằm đúng chỗ.</q>
    <q t="Thuật toán giải Tháp Hà Nội là gì?">Đệ quy: chuyển n − 1 vòng trên cùng sang cọc trung gian, chuyển vòng lớn nhất sang cọc đích, rồi chuyển n − 1 vòng trở lại lên trên nó. Từ đó T(n) = 2·T(n − 1) + 1 = 2ⁿ − 1.</q>
    <q t="Chơi Tháp Hà Nội online ở đâu?">Ngay tại đây: <a href="/hanoi/?lang=vi">mô hình Tháp Hà Nội</a> với 3–7 vòng, bộ đếm nước đi và bản đồ mọi vị trí hiện đường bạn đã đi.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Đọc tiếp">
  <b-links cols="2">
    <item href="/blog/fifteen-puzzle-14-15/" k="Trò chơi" t="Trò 15 ô: 14 và 15">vì sao thế cờ này không giải được</item>
    <item href="/blog/longest-ring-arrangement/" k="Giải thích" t="Cách xếp rối nhất trên vòng">cùng câu hỏi về vị trí xa nhất</item>
    <item href="/peoples-proof/#vi" k="Dự án" t="People's Proof">tìm cách xếp xa nhất của hàng lá bài bằng tác tử của bạn</item>
    <item href="https://vi.wikipedia.org/wiki/Th%C3%A1p_H%C3%A0_N%E1%BB%99i" k="Nguồn" t="Tháp Hà Nội trên Wikipedia" ext>lịch sử, lời giải, biến thể</item>
  </b-links>
</b-chapter>
<b-footer>Công thức, cách nhị phân, truyền thuyết và các dị bản, bút danh của Lucas, 585 tỉ năm và phép so sánh với tuổi vũ trụ, bốn cọc và 129 nước cho 15 vòng lấy từ bài Wikipedia “Tower of Hanoi”; đường kính và câu hỏi mở cho bốn cọc trở lên lấy từ “Hanoi graph”. Lời giải ba vòng, bản đồ 27 vị trí và các khung lồng nhau trong hình do chương trình tính ra. Ngày kiểm tra: 14.12.2026.</b-footer>
</b-post>
