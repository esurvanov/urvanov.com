---
title: Vì sao trong trò chơi xếp số 15 không thể đổi chỗ 14 và 15: chứng minh bằng cách đếm nghịch thế
seoTitle: Trò chơi xếp số 15: vì sao không đổi được 14 và 15
date: 2026-12-14
updated: 2026-12-15
description: Vì sao trong trò chơi xếp số 15 không thể đổi chỗ 14 và 15, cách kiểm tra trong một phút xem bàn có giải được không, cách xếp hàng cuối và mô hình trực tuyến.
tags: trò chơi xếp số 15, câu đố, toán học, tính chẵn lẻ của hoán vị, đồ thị Cayley
category: research
layout: wide
math: true
mentions: trò chơi xếp số 15, game 15 ô, 15 puzzle, 14 và 15, bàn không giải được, cách giải trò chơi 15, hàng cuối, chơi trực tuyến, Sam Loyd, Noyes Chapman, Johnson và Story, tính chẵn lẻ của hoán vị, nghịch thế, bất biến, số của Chúa, đồ thị trạng thái, People's Proof
toc: answer=Trả lời | play=Mô hình | count=Nghịch thế | moves=Vì sao nước đi không giúp | halves=Hai nửa | check=Kiểm tra bàn | lastrow=Hàng cuối | history=Lịch sử | farthest=Bàn xa nhất | faq=Câu hỏi | next=Đọc thêm
---

Trong trò chơi xếp số 15, không thể đổi chỗ hai ô 14 và 15 bằng những nước đi thông thường. Hãy đếm các cặp ô mà số lớn đứng trước số nhỏ rồi cộng thêm số thứ tự hàng của ô trống: không nước đi nào làm thay đổi tổng đó là chẵn hay lẻ. Bàn đã xếp xong có tổng chẵn, bàn có 14 và 15 đổi chỗ có tổng lẻ, nên bàn này không bao giờ biến thành bàn kia.

<b-post series="kto">
<b-cta href="/peoples-proof/#vi" k="Bài toán mở · People's Proof" t="Cùng các nhà toán học giải một bài toán chưa có lời giải, bằng tác tử AI của riêng bạn" icon="users">Bài toán do các nhà toán học của dự án CayleyPy đặt ra, nhóm đã dạy mạng nơ-ron giải khối Rubik 4×4×4 và 5×5×5: cách sắp xếp rối nhất của một hàng 16 lá bài cần bao nhiêu nước, 134 hay 135? Chưa ai biết. Tác tử của bạn tính toán, còn một chương trình kiểm tra mọi kết quả nó mang về.</b-cta>

<b-chapter id="answer" icon="help-circle" title="Trả lời: bàn có 14 và 15 đổi chỗ không thể giải được">
  <b-why>Một bàn mà mọi ô đều đúng chỗ trừ 14 và 15 thuộc về một nửa trong số mọi cách sắp xếp, nửa mà từ đó không chuỗi nước đi nào dẫn tới bàn đã xếp xong<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «half of the starting positions for the n puzzle are impossible to resolve, no matter how many moves are made» — en.wikipedia.org/wiki/15_puzzle"/>. Dù trượt các ô thế nào, vẫn có một cặp bị ngược hoặc một nghịch thế khác xuất hiện ở chỗ khác.</b-why>

  Trò chơi xếp số 15 là một bàn 4×4 với các ô số từ 1 đến 15 và một ô trống. Chỉ có một loại nước đi: một ô nằm cạnh ô trống trong cùng hàng hoặc cùng cột trượt vào ô trống. Mục tiêu là xếp các ô theo thứ tự, ô trống ở góc dưới bên phải.

  <b-art names="fifteen-puzzle-14-15/swap" wide/>
  <b-cap>Bên trái là bàn có 14 và 15 đổi chỗ; bên phải là bàn đã xếp xong. Không chuỗi nước đi nào nối hai bàn này.</b-cap>

  **Có thể làm gì với một bàn như vậy?** Bằng nước đi thì không làm gì được: dấu hiệu phân biệt hai nửa không bao giờ thay đổi sau một nước đi. Còn ba lối ra:

  <b-table>
    <table><thead>
    <tr><th>Hành động</th><th>Kết quả</th></tr>
    </thead><tbody>
    <tr><td>trượt các ô bao nhiêu nước tùy ý</td><td>không giải được: bàn vẫn ở cùng một nửa</td></tr>
    <tr><td>nhấc hai ô bất kỳ ra và đổi chỗ chúng</td><td>bàn chuyển sang nửa kia và giải được</td></tr>
    <tr><td>đặt mục tiêu «14 và 15 đứng ngược»</td><td>giải được: mục tiêu đó nằm cùng một nửa</td></tr>
    </tbody></table>
  </b-table>

  Bên dưới: một mô hình cho thấy dấu hiệu này sau mỗi nước đi, lý do nó không bao giờ đổi, và một phép kiểm tra mất một phút cho bất kỳ bàn nào.
</b-chapter>

<b-chapter id="play" icon="play" title="Mô hình: trò chơi xếp số và bản đồ mọi cách sắp xếp">
  <b-why>Hai nửa dễ thấy nhất trên một bàn nhỏ 2×3: nó chỉ có 720 cách sắp xếp, và tất cả nằm vừa trên một bản đồ. Bên trái mô hình là bàn: bấm vào một ô cạnh ô trống thì ô đó trượt. Bên phải là bản đồ: một chấm là một cách sắp xếp, một đường là một nước đi giữa hai cách sắp xếp. Chấm trắng cho biết bạn đang ở đâu.</b-why>

  <b-embed-frame src="/fifteen/?lang=vi" title="Trò chơi xếp số trực tuyến: bàn 2×3 và bản đồ mọi cách sắp xếp của nó" ratio="16/11"/>
  <b-cap>Mô hình cũng mở riêng được: <a href="/fifteen/?lang=vi">trò chơi xếp số trực tuyến với bản đồ mọi cách sắp xếp</a>. Nút «Nhấc ra và đổi chỗ 1 và 2» làm điều mà không nước đi nào làm được: chấm nhảy sang phần kia của bản đồ.</b-cap>

  Bản đồ của bàn 2×3 chia thành hai phần, mỗi phần 360 cách sắp xếp, không có một đường nào nối giữa chúng. Đó chính là hai nửa trong câu trả lời: không nước đi nào dẫn từ phần này sang phần kia. Bàn 4×4 cũng có hai phần, nhưng mỗi phần có hơn mười nghìn tỷ cách sắp xếp, không thể vẽ một bản đồ như vậy. Vì thế, với bàn 4×4, mô hình có thêm một thẻ thứ hai: bàn và số nghịch thế, cho biết bàn thuộc nửa nào mà không cần bản đồ.

  Những gì nên thử trong mô hình:

  <b-table>
    <table><thead>
    <tr><th>Làm gì</th><th>Thấy gì</th></tr>
    </thead><tbody>
    <tr><td>trượt một ô</td><td>chấm trắng đi theo một đường sang chấm bên cạnh, và số nước trong dòng «Còn … nước nữa là xong» thay đổi 1</td></tr>
    <tr><td>bấm «Xáo bằng nước đi»</td><td>30 nước ngẫu nhiên: chấm rời xa tâm nhưng vẫn ở phần màu xanh</td></tr>
    <tr><td>bấm «Nhấc ra và đổi chỗ 1 và 2»</td><td>một đường nét đứt, và chấm giờ nằm ở phần màu cam ghi «không bao giờ xếp được»; từ đó các nước đi chỉ đưa nó đi quanh phần này</td></tr>
    <tr><td>mở thẻ bàn 4×4 có đếm nghịch thế</td><td>sau mỗi nước đi có ba số: số nghịch thế, hàng của ô trống và tổng của chúng; không nước đi nào đổi tính chẵn lẻ của tổng</td></tr>
    </tbody></table>
  </b-table>

  Vì sao không nước đi nào dẫn từ phần này sang phần kia của bản đồ được giải thích ở hai mục tiếp theo: trước tiên nghịch thế là gì, sau đó mỗi nước đi làm gì với nó.
</b-chapter>

<b-chapter id="count" icon="lines" title="Đếm nghịch thế: điều gì thay đổi khi hai ô đứng ngược">
  <b-why>Số đầu tiên trên thẻ bàn 4×4 của mô hình là số nghịch thế. Một nghịch thế là một cặp ô mà số lớn hơn đứng trước khi đọc bàn theo từng hàng, từ trái sang phải và từ trên xuống dưới, bỏ qua ô trống. Bàn đã xếp xong không có nghịch thế nào; bàn có 14 và 15 đổi chỗ có đúng một nghịch thế.</b-why>

  <b-art names="fifteen-puzzle-14-15/count" wide/>
  <b-cap>Bàn được đọc theo từng hàng. Ở hàng dưới cùng, 15 đứng trước 14: đó là nghịch thế duy nhất.</b-cap>

  Để đếm, với mỗi ô hãy xem có bao nhiêu ô nhỏ hơn đứng sau nó khi đọc, rồi cộng lại. Với ô 15 ở hàng dưới cùng, đó là một ô, ô 14; với các ô khác là không. Gọi $I$ là số nghịch thế và $r$ là hàng của ô trống tính từ trên xuống, từ 1 đến 4. Khi đó tổng trong mô hình là

  $$S = I + r$$

  Tính chẵn lẻ của số nghịch thế được gọi là tính chẵn lẻ của hoán vị. Bản thân số $I$ nhảy lung tung sau mỗi nước đi, nhưng tính chẵn lẻ của nó thay đổi một cách dự đoán được: cùng lúc với hàng của ô trống.
</b-chapter>

<b-chapter id="moves" icon="refresh-cw" title="Vì sao không nước đi nào giúp được">
  <b-why>Giờ đã rõ một nước đi làm gì với hai phần của tổng $S = I + r$. Nước đi ngang không động tới phần nào. Nước đi lên hoặc xuống làm mỗi phần thay đổi một số lẻ, và cộng lại thì tổng thay đổi một số chẵn. Vậy sau bất kỳ nước đi nào, tính chẵn lẻ của $S$ vẫn như trước.</b-why>

  <b-art names="fifteen-puzzle-14-15/moves" wide/>
  <b-cap>Bên trái là nước đi ngang: thứ tự đọc các ô không đổi. Bên phải là nước đi xuống: ô 11 nhảy qua 12, 13 và 14.</b-cap>

  <b-steps round>
    <step t="Nước đi ngang">Một ô trượt vào ô trống trong cùng hàng của nó. Đọc theo hàng, thứ tự các ô vẫn như cũ, số nghịch thế vẫn như cũ, và ô trống vẫn ở hàng đó. Tổng không đổi.</step>
    <step t="Nước đi lên hoặc xuống">Ô chuyển sang hàng bên cạnh và, khi đọc, nằm ở phía bên kia của ba ô ở giữa vị trí cũ và vị trí mới. Thứ tự của mỗi cặp trong ba cặp đó bị đảo, nên số nghịch thế thay đổi 1 hoặc 3. Ô trống chuyển sang hàng bên cạnh.</step>
    <step t="Kết quả">Bàn đã xếp xong có $I = 0$, $r = 4$, tổng 4: chẵn. Bàn có 14 và 15 đổi chỗ có $I = 1$, $r = 4$, tổng 5: lẻ. Nước đi không bao giờ đổi tính chẵn lẻ, nên bàn thứ hai không bao giờ tới được bàn thứ nhất.</step>
  </b-steps>

  Các thay đổi trong một nước đi lên hoặc xuống, viết bằng công thức:

  $$\Delta I \in \{-3,\ -1,\ +1,\ +3\}, \qquad \Delta r = \pm 1$$

  $$\Delta S = \Delta I + \Delta r \in \{-4,\ -2,\ 0,\ +2,\ +4\}$$

  Một tính chất mà không nước đi nào thay đổi được gọi là bất biến. Để chứng minh từ bàn A không tới được bàn B, chỉ cần tìm một bất biến mà hai bàn khác nhau. Ở đây bất biến là tính chẵn lẻ của tổng $S$.
</b-chapter>

<b-chapter id="halves" icon="layers" title="Hai nửa: mọi bàn đều chia làm đôi">
  <b-why>Bất biến cũng cho thấy toàn cảnh. Tính chẵn lẻ của $S$ chia mọi bàn thành hai nhóm, một nhóm tổng chẵn và một nhóm tổng lẻ, và không nước đi nào vượt từ nhóm này sang nhóm kia. Vẽ mỗi bàn là một chấm và mỗi nước đi là một đường, ta được hai phần tách rời có cùng kích thước.</b-why>

  Trò chơi thật có quá nhiều bàn để vẽ, nên hình minh họa dùng bàn 2×2 với ba ô. Nó có 24 bàn, và mỗi bàn có đúng hai nước đi: ô trống di chuyển theo hàng hoặc theo cột của nó.

  <b-art names="fifteen-puzzle-14-15/halves" wide/>
  <b-cap>Một chấm là một bàn 2×2, một đường là một nước đi: ba bàn bên trái cho thấy các chấm cạnh nhau khác nhau ở một ô được trượt. Ở vòng bên phải, 1 và 2 đứng ngược, bàn đã xếp xong không có ở đó, và không nước đi nào dẫn tới đó.</b-cap>

  Bên trong mỗi phần có thể tới được mọi bàn: điều này cũng đã được chứng minh, và với mọi bàn từ 2×2 trở lên có đúng hai phần<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «there are exactly two equivalency classes of mutually accessible arrangements» — en.wikipedia.org/wiki/15_puzzle"/>. Bàn 4×4 có

  $$\frac{16!}{2} = 10\,461\,394\,944\,000$$

  bàn trong mỗi nửa, hơn mười nghìn tỷ. Một hình như vậy được gọi là đồ thị trạng thái; với các câu đố mà nước đi sắp xếp lại các ô, đó là một trường hợp riêng của đồ thị Cayley.

  <b-art names="fifteen-puzzle-14-15/total" wide/>
  <b-cap>Mọi bàn chia đúng làm đôi: bàn đã xếp xong ở nửa bên trái, bàn có 14 và 15 đổi chỗ ở nửa bên phải.</b-cap>
</b-chapter>

<b-chapter id="check" icon="checklist" title="Cách kiểm tra trong một phút xem bàn có giải được không">
  <b-why>Vì nửa được xác định bởi tính chẵn lẻ của $S$, có thể kiểm tra bất kỳ bàn nào trên giấy. Đếm nghịch thế và cộng hàng của ô trống tính từ trên xuống, từ 1 đến 4. Tổng chẵn: bàn giải được; tổng lẻ: không giải được. Quy tắc này đúng cho bàn 4×4.</b-why>

  <b-steps round>
    <step t="Viết các ô ra">Đọc bàn theo từng hàng, từ trái sang phải, từ trên xuống dưới, bỏ qua ô trống: được một dãy 15 số.</step>
    <step t="Đếm nghịch thế">Với mỗi số, đếm xem bên phải nó có bao nhiêu số nhỏ hơn. Cộng lại.</step>
    <step t="Cộng hàng của ô trống">Hàng của ô trống tính từ trên xuống: 1, 2, 3 hoặc 4.</step>
    <step t="Xem chẵn lẻ">Tổng chẵn: giải được. Tổng lẻ: không.</step>
  </b-steps>

  Bốn bước ấy trên một bàn mà nghịch thế đếm được bằng mắt:

  <b-art names="fifteen-puzzle-14-15/check" wide/>
  <b-cap>Các ô 13, 14 và 15 đứng trước 12: ba cung, ba nghịch thế. Ô trống ở hàng 3. Tổng 6 là số chẵn, nên bàn này giải được.</b-cap>

  **Quy tắc trên ba bàn:**

  <b-table>
    <table><thead>
    <tr><th>Bàn</th><th>Nghịch thế</th><th>Hàng của ô trống</th><th>Tổng</th><th>Kết quả</th></tr>
    </thead><tbody>
    <tr><td>đã xếp xong, ô trống ở góc dưới bên phải</td><td>0</td><td>4</td><td>4</td><td>giải được</td></tr>
    <tr><td>14 và 15 đổi chỗ</td><td>1</td><td>4</td><td>5</td><td>không giải được</td></tr>
    <tr><td>1–15 theo thứ tự, ô trống ở góc trên bên trái</td><td>0</td><td>1</td><td>1</td><td>không giải được</td></tr>
    </tbody></table>
  </b-table>

  **Có thể hỏi tác tử AI không?** Có thể nhờ nó viết phép kiểm tra: «Viết một hàm: đầu vào là 16 số của bàn 4×4 theo từng hàng, 0 là ô trống; đầu ra là bàn có giải được không. Đếm nghịch thế bỏ qua số 0 và cộng hàng của số 0 tính từ trên xuống, bắt đầu từ 1; tổng chẵn nghĩa là giải được. Thử trên bàn đã xếp xong và bàn có 14 và 15 đổi chỗ».
</b-chapter>

<b-chapter id="lastrow" icon="grid" title="Hàng cuối: cách xếp và khi nào không xếp được">
  <b-why>Phần lớn mọi người gặp quy tắc này ở hàng cuối: mọi thứ đã xếp xong, cuối cùng còn 15 và 14. Bàn đó đã ở nửa kia và không giải được. Nếu tổng chẵn, hàng cuối được xếp bằng các nước xoay vòng trong một ô vuông 2×2.</b-why>

  Một nước xoay vòng là bốn nước liên tiếp trong đó ô trống đi vòng quanh một ô vuông 2×2. Ba ô trong ô vuông đó dịch đi một chỗ theo vòng, phần còn lại của bàn không thay đổi.

  <b-art names="fifteen-puzzle-14-15/cycle" wide/>
  <b-cap>Ô trống đi vòng quanh một ô vuông 2×2 trong bốn nước. Các ô 13, 14 và 15 dịch đi một chỗ theo vòng.</b-cap>

  Dịch ba ô theo vòng tương đương với hai lần đổi chỗ liên tiếp, nên giữ nguyên tính chẵn lẻ. Lặp lại các nước xoay vòng trong những ô vuông khác nhau sẽ xếp xong hai hàng cuối từ bất kỳ bàn nào có tổng chẵn. Một lần đổi chỗ hai ô không thể tạo ra từ các nước xoay vòng: nó đổi tính chẵn lẻ, còn các nước đi thì không.

  <b-table>
    <table><thead>
    <tr><th>Hàng cuối</th><th>Tổng $S$</th><th>Làm gì</th></tr>
    </thead><tbody>
    <tr><td>13 14 15, ô trống ở cuối</td><td>4, chẵn</td><td>không cần gì: đã xong</td></tr>
    <tr><td>13 15 14, ô trống ở cuối</td><td>5, lẻ</td><td>không giải được bằng nước đi; bàn đã bị xáo bằng cách nhấc ô ra</td></tr>
    <tr><td>15 13 14, ô trống ở cuối</td><td>6, chẵn</td><td>giải được: bằng các nước xoay vòng trong những ô vuông của hai hàng dưới</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="history" icon="clock" title="Lịch sử: giải thưởng của Sam Loyd mà không ai giành được">
  <b-why>Phần toán này có lịch sử riêng: chứng minh xuất hiện trước giải thưởng nổi tiếng nhất cho một nước đi bất khả. Ông trưởng bưu điện Noyes Chapman ở bang New York đã cho bạn bè xem những bàn xếp số đầu tiên vào năm 1874, và đến năm 1880 trò chơi thành cơn sốt ở Mỹ. Từ năm 1891, <a href="https://en.wikipedia.org/wiki/Sam_Loyd" target="_blank" rel="noopener">Sam Loyd</a> tự nhận là người phát minh và hứa thưởng 1000 đô la cho ai đổi được 14 và 15 về đúng chỗ<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «Loyd had no connection to the invention or initial popularity of the puzzle» — en.wikipedia.org/wiki/15_puzzle"/>.</b-why>

  Loyd có thể hứa thưởng mà không sợ mất tiền: mười hai năm trước đó, năm 1879, hai nhà toán học <a href="https://en.wikipedia.org/wiki/William_Woolsey_Johnson" target="_blank" rel="noopener">William Johnson</a> và <a href="https://en.wikipedia.org/wiki/William_Edward_Story" target="_blank" rel="noopener">William Story</a> đã đăng trên American Journal of Mathematics <a href="https://doi.org/10.2307/2369492" target="_blank" rel="noopener">một chứng minh bằng tính chẵn lẻ</a> rằng một nửa số bàn xuất phát không giải được. Wikipedia ghi chú riêng rằng Loyd không liên quan gì tới việc phát minh hay cơn sốt đầu tiên.

  Trên dòng thời gian, chứng minh có trước giải thưởng mười hai năm:

  <b-art names="fifteen-puzzle-14-15/timeline" wide/>
  <b-cap>Màu xanh: chứng minh năm 1879. Màu cam: những năm Loyd treo thưởng cho một lần đổi chỗ bất khả.</b-cap>
</b-chapter>

<b-chapter id="farthest" icon="target" title="Bàn xa nhất: 80 nước, và một bài toán tương tự chưa có lời giải">
  <b-why>Nửa giải được đặt ra một câu hỏi khác: bàn rối nhất cần bao nhiêu nước. Mọi bàn 4×4 giải được đều xếp xong trong tối đa 80 nước trượt một ô, và đúng 17 bàn cần đủ 80 nước. Số nước lớn nhất trên một đường ngắn nhất này được gọi là số của Chúa<b-proof href="https://en.wikipedia.org/wiki/15_puzzle" quote="Wikipedia: «lengths of optimal solutions range from 0 to 80 single-tile moves (there are 17 configurations requiring 80 moves)» — en.wikipedia.org/wiki/15_puzzle"/>.</b-why>

  Với bàn nhỏ 3×3 có tám ô, con số là 31 nước. Với bàn 4×4, câu trả lời cần những phép tính lớn: có hơn mười nghìn tỷ bàn giải được. Trên đồ thị trạng thái, số của Chúa là đường kính: khoảng cách dài nhất trong số các khoảng cách ngắn nhất giữa hai điểm.

  Tất cả các con số đặt cạnh nhau, từ bàn nhỏ nhất tới hàng lá bài mà câu trả lời vẫn đang được tìm:

  <b-art names="fifteen-puzzle-14-15/farthest" wide/>
  <b-cap>Số của bàn 2×2 và 2×3 có được bằng cách duyệt mọi bàn, số của 3×3 và 4×4 lấy từ Wikipedia, số của hàng lá bài lấy từ bài toán People's Proof. Phần nét đứt là câu trả lời chưa ai có.</b-cap>

  Với một số câu đố, câu hỏi này vẫn còn bỏ ngỏ. Một hàng lá bài với ba nước đi được phép (đổi chỗ hai lá đầu, đổi chỗ mọi cặp kề nhau bắt đầu từ lá thứ nhất hoặc từ lá thứ hai) hoạt động y như vậy: cách sắp xếp, nước đi, cách sắp xếp xa nhất. Với 15 lá, câu trả lời đã biết, 117 nước; với 16 lá thì chưa biết, 134 hay 135. Bạn có thể tìm nó bằng tác tử AI của mình trong dự án <a href="/peoples-proof/#vi">People's Proof</a>: tác tử nhận một phần việc tìm kiếm, tính toán trên máy của bạn, và một chương trình kiểm tra kết quả.

  <b-callout icon="bulb">Có thể xem đồ thị của những cách sắp xếp như vậy ngay trong trình duyệt: <a href="/cayley-graph/">đồ thị của câu đố hàng lá bài</a> cho thấy mỗi cách sắp xếp là một điểm và mỗi nước đi là một đường.</b-callout>
</b-chapter>

<b-chapter id="faq" icon="chat" title="Câu hỏi thường gặp">
  <b-faq-cards>
    <q t="Có thể đổi chỗ 14 và 15 trong trò chơi xếp số 15 không?">Bằng nước đi thông thường thì không. Nước đi không bao giờ đổi tính chẵn lẻ của «số nghịch thế + hàng của ô trống», mà bàn đã xếp xong và bàn có 14 và 15 đổi chỗ có tính chẵn lẻ khác nhau. Chỉ đổi được bằng cách nhấc các ô ra.</q>
    <q t="Làm sao biết một bàn xếp số không giải được?">Viết các ô theo từng hàng, bỏ qua ô trống, đếm các cặp mà số lớn đứng trước rồi cộng hàng của ô trống tính từ trên xuống. Tổng lẻ nghĩa là bàn không giải được.</q>
    <q t="Làm sao xếp hàng cuối của trò chơi xếp số 15?">Bằng các nước xoay vòng: ô trống đi vòng quanh một ô vuông 2×2 và ba ô trong đó dịch theo vòng. Nếu cuối cùng còn 15 và 14 đứng ngược, nước đi không sửa được: bàn đã bị xáo bằng cách nhấc ô ra.</q>
    <q t="Mọi bàn xếp số cần nhiều nhất bao nhiêu nước?">Mọi bàn 4×4 giải được cần tối đa 80 nước trượt một ô. Đúng 17 bàn cần đủ 80 nước.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Đọc thêm">
  <b-links cols="2">
    <item href="/fifteen/?lang=vi" k="Mô hình" t="Trò chơi xếp số trực tuyến">bàn 2×3 với bản đồ mọi cách sắp xếp và bàn 4×4 có đếm nghịch thế</item>
    <item href="/blog/tower-of-hanoi-moves/" k="Câu đố" t="Tháp Hà Nội">cần bao nhiêu nước và vì sao là 2ⁿ − 1</item>
    <item href="/peoples-proof/#vi" k="Dự án" t="People's Proof">dùng tác tử của bạn tìm cách sắp xếp xa nhất của một hàng lá bài</item>
    <item href="https://en.wikipedia.org/wiki/15_puzzle" k="Nguồn" t="15 puzzle trên Wikipedia" ext>lịch sử, chứng minh và số của Chúa (tiếng Anh)</item>
  </b-links>
</b-chapter>
<b-footer>Các mốc thời gian, giải thưởng của Loyd, chứng minh của Johnson và Story, hai nửa của mọi bàn và số của Chúa 80 lấy từ bài Wikipedia «15 puzzle»; bài báo của Johnson và Story đăng trên American Journal of Mathematics, 1879, tập 2, số 4. Số 16! và một nửa của nó được tính; đồ thị bàn 2×2 trong hình được tính bằng cách duyệt cả 24 bàn; nước xoay vòng và các tổng trong bảng hàng cuối được tính. Kiểm tra ngày 14.12.2026.</b-footer>
</b-post>
