---
title: Tác nhân AI dùng để làm gì: giao việc gì, ba dấu hiệu và ví dụ
seoTitle: Tác nhân AI dùng để làm gì: giao việc gì và ví dụ
date: 2026-12-14
updated: 2026-12-15
description: Nên giao việc gì cho tác nhân AI như Claude Code hay Codex: ba dấu hiệu, ví dụ với mã và dữ liệu, giới hạn, và mô hình nơi phép kiểm tra bắt lỗi.
tags: tác nhân AI, Claude Code, Codex, việc cho tác nhân AI, ví dụ, People's Proof
category: research
layout: wide
mentions: tác nhân AI dùng để làm gì, việc cho tác nhân AI, ví dụ tác nhân AI, ứng dụng của tác nhân AI, tác nhân AI cho lập trình, giới hạn của tác nhân AI, Claude Code, Codex, kiểm tra kết quả, tìm kiếm vét cạn, People's Proof, CayleyPy, đồ thị Cayley
toc: answer=Trả lời | model=Mô hình | signs=Ba dấu hiệu | examples=Ví dụ | bad=Giới hạn | case=Bài toán thật | loop=Tác nhân làm việc thế nào | where=Đáp án đang ở đâu | start=Bắt đầu | faq=Câu hỏi | next=Đọc tiếp
---

Tác nhân AI dùng cho những việc mà một chương trình kiểm tra được, chia được thành nhiều phần giống nhau và chạy được khi không có bạn, kể cả ban đêm: chuyển mã có kiểm thử, chuyển dữ liệu có đối soát, các cuộc tìm kiếm lớn. Thư gửi khách hàng và chiến lược nên để con người làm. Một bài toán có đủ ba dấu hiệu là cuộc tìm kiếm trên hàng bài trong People's Proof.

<b-post series="harness">
<b-cta href="/peoples-proof/#vi" k="Bài toán mở · People's Proof" t="Cùng các nhà toán học giải một bài toán chưa có lời giải, qua tác nhân AI của chính bạn" icon="users">Bài toán do các nhà toán học của dự án CayleyPy đặt ra, cũng là nhóm đã dạy mạng nơ-ron giải khối Rubik 4×4×4 và 5×5×5: cách xếp rối nhất của một hàng 16 lá bài cần bao nhiêu nước, 134 hay 135? Chưa ai biết. Tác nhân của bạn tính toán, còn một chương trình kiểm tra mọi kết quả nó mang về.</b-cta>

<b-chapter id="answer" icon="help-circle" title="Trả lời: giao cho tác nhân việc mà chương trình kiểm tra được">
  <b-why>Tác nhân sai cũng tự tin như khi đúng. Vì vậy nên giao cho nó việc mà phép kiểm tra bắt được lỗi: kiểm thử, đối soát, một chương trình chấp nhận hoặc từ chối kết quả. Khi đó bạn có thể rời đi và quay lại với việc đã xong.</b-why>

  Các danh sách «40 việc cho tác nhân AI» thường gom đủ thứ: thư từ, báo cáo, trả lời khách hàng. Tác nhân làm được, nhưng bạn phải tự đọc từng kết quả. Lợi ích xuất hiện ở chỗ không cần đọc: chương trình đã kiểm tra kết quả, bạn chỉ nhìn kết cục.

  Trước khi giao việc, hãy tự hỏi ba câu. Nếu cả ba câu trả lời nằm ở cột giữa, tác nhân sẽ làm lâu và không cần bạn:

  <b-table>
    <table><thead>
    <tr><th>Câu hỏi</th><th>Việc phù hợp</th><th>Việc không phù hợp</th></tr>
    </thead><tbody>
    <tr><td>Ai nói «xong»?</td><td>kiểm thử, đối soát, một chương trình</td><td>«tôi sẽ tự xem»</td></tr>
    <tr><td>Việc chia được thành bao nhiêu phần?</td><td>hàng chục trở lên, mỗi phần kiểm tra riêng</td><td>một</td></tr>
    <tr><td>Giữa chừng tác nhân sẽ hỏi gì?</td><td>không gì cả: thế nào là thành công đã định trước</td><td>«chọn phương án nào?»</td></tr>
    </tbody></table>
  </b-table>
</b-chapter>

<b-chapter id="model" icon="play" title="Mô hình: tác nhân tìm, chương trình kiểm tra">
  <b-why>Vì sao phép kiểm tra quyết định tất cả thì tự tay thử là thấy rõ nhất. Trong mô hình, tác nhân tìm cách sắp xếp lại từng cách xếp của một hàng bài, còn chương trình kiểm tra lặp lại các nước đi của nó và chỉ chấp nhận khi hàng đã đúng thứ tự. Tác nhân trong mô hình cố ý sai, nhưng đáp án vẫn đúng.</b-why>

  <b-embed-frame src="/agent-check/?lang=vi" title="Mô hình: tác nhân duyệt các cách xếp hàng bài, chương trình kiểm tra từng cách" ratio="16/10"/>
  <b-cap>Mô hình cũng mở riêng được: <a href="/agent-check/?lang=vi">tác nhân tìm, chương trình kiểm tra</a>. Một ô vuông bên phải là một cách xếp; một khối ô vuông là các cách xếp có cùng lá bài đầu tiên.</b-cap>

  Hàng có n lá bài và được phép ba nước đi: đổi chỗ hai lá đầu; đổi chỗ các cặp 1–2, 3–4 và tiếp tục như vậy; đổi chỗ các cặp 2–3, 4–5 và tiếp tục như vậy. Với mỗi cách xếp, tác nhân đề xuất các nước đi đưa hàng về thứ tự 1, 2, 3… Chương trình kiểm tra không biết tác nhân tìm ra chúng thế nào: nó chỉ lặp lại các nước đi và xem kết quả. Nên thử:

  <b-table>
    <table><thead>
    <tr><th>Bấm gì</th><th>Bạn sẽ thấy gì</th></tr>
    </thead><tbody>
    <tr><td>«Một cách xếp, chậm»</td><td>các lá bài đổi chỗ từng nước, cuối cùng hiện «chấp nhận» hoặc «từ chối»</td></tr>
    <tr><td>«Tác nhân mắc lỗi: 1 lần trong 3», rồi «Chạy tác nhân»</td><td>ô màu cam: phép kiểm tra bắt được lỗi và tác nhân làm lại cách xếp đó</td></tr>
    <tr><td>chờ cuộc tìm kiếm kết thúc</td><td>ô trắng là các cách xếp rối nhất cùng số nước đi của chúng; con số này giống nhau dù tỉ lệ lỗi thế nào</td></tr>
    <tr><td>«Số thẻ: 7»</td><td>5040 cách xếp thay vì 120: mỗi lá mới nhân khối lượng công việc lên, vì vậy mới giao cho tác nhân</td></tr>
    </tbody></table>
  </b-table>

  Khi tác nhân đã chạy, bạn không phải làm gì: tác nhân làm việc, phép kiểm tra quyết định, bạn nhìn kết cục. Việc đáng giao cho tác nhân trông như vậy.
</b-chapter>

<b-chapter id="signs" icon="checklist" title="Ba dấu hiệu của việc nên giao cho tác nhân">
  <b-why>Mô hình có ba tính chất, và chính ba tính chất này phân biệt mọi việc tốt cho tác nhân: chương trình kiểm tra kết quả, việc chia được thành phần, không cần câu trả lời của bạn ở mỗi bước. Càng nhiều dấu hiệu trùng, tác nhân càng tự làm lâu và bạn càng ít phải đọc.</b-why>

  <b-art names="what-to-give-ai-agent/fit" wide/>
  <b-cap>Ba dấu hiệu, dưới mỗi dấu hiệu là ví dụ về việc thiếu nó.</b-cap>

  <b-steps round>
    <step t="Chương trình kiểm tra kết quả">Kiểm thử, đối soát tổng, trình biên dịch, kiểm tra định dạng. Tác nhân có thể tự chạy kiểm tra, thấy lỗi và sửa mà không hỏi bạn. Trong mô hình đó là chương trình lặp lại các nước đi của tác nhân.</step>
    <step t="Việc chia được thành phần">Một trăm tệp, một nghìn bản ghi, một tỉ phương án. Mỗi phần làm và kiểm tra riêng, một phần hỏng không làm hỏng các phần khác. Trong mô hình một phần là một cách xếp.</step>
    <step t="Tác nhân làm được khi không có bạn">Không có câu hỏi nào cần bạn trả lời giữa chừng: thế nào là thành công đã quyết định trước. Khi đó tác nhân làm việc ban đêm và dùng hạn mức gói thuê bao mà nếu không sẽ bị bỏ phí.</step>
  </b-steps>
</b-chapter>

<b-chapter id="examples" icon="list-check" title="Ví dụ về việc giao cho tác nhân AI">
  <b-why>Đây là những việc thường ngày được xếp theo ba dấu hiệu. Ở trên là việc tác nhân tự làm từ đầu đến cuối, ở dưới là việc cần con người.</b-why>

  <b-table>
    <table><thead>
    <tr><th>Việc</th><th>Ai kiểm tra</th><th>Chia thành phần nào</th><th>Không cần bạn?</th></tr>
    </thead><tbody>
    <tr><td>chuyển mã sang phiên bản thư viện mới</td><td>kiểm thử và bản dựng</td><td>theo tệp</td><td>có</td></tr>
    <tr><td>sửa danh sách các kiểm thử đang lỗi</td><td>chính các kiểm thử đó</td><td>theo kiểm thử</td><td>có</td></tr>
    <tr><td>chuyển dữ liệu từ bảng cũ sang bảng mới</td><td>đối soát tổng và số dòng</td><td>theo bản ghi</td><td>có</td></tr>
    <tr><td>dịch giao diện theo bảng thuật ngữ</td><td>kiểm tra rằng mọi chuỗi đã dịch và thuật ngữ khớp</td><td>theo màn hình</td><td>có, trừ khâu đọc duyệt</td></tr>
    <tr><td>tìm kiếm lớn, ví dụ tìm một cách xếp trong trò đố</td><td>chương trình kiểm tra</td><td>theo phần của cuộc tìm kiếm</td><td>có</td></tr>
    <tr><td>thư gửi khách hàng</td><td>chỉ con người</td><td>không chia được</td><td>không, cần đọc</td></tr>
    <tr><td>chọn chiến lược sản phẩm</td><td>chỉ thời gian</td><td>không chia được</td><td>không</td></tr>
    </tbody></table>
  </b-table>

  Tác nhân AI hợp nhất với lập trình, vì mã gần như luôn có phép kiểm tra riêng: kiểm thử, bản dựng, kiểm tra kiểu. Chỗ nào chưa có kiểm thử, hãy nhờ tác nhân viết chúng trước rồi mới sửa mã.
</b-chapter>

<b-chapter id="bad" icon="alert-circle" title="Giới hạn: việc không nên giao cho tác nhân">
  <b-why>Đừng để tác nhân tự làm không ai trông những việc mà chỉ con người đánh giá được chất lượng, việc mà một lỗi không thể đảo ngược, và việc cần quyền truy cập tiền hoặc dữ liệu của người khác.</b-why>

  **Tác nhân có gửi thư hàng loạt cho khách được không?** Viết bản nháp thì được, tự gửi thì không: thư đã gửi không lấy lại được, và chỉ con người kiểm tra được giọng văn và nội dung. Ranh giới tốt: tác nhân chuẩn bị, con người bấm «gửi».

  **Nếu có kiểm tra nhưng yếu thì sao?** Khi đó tác nhân có thể học cách lách nó: ví dụ sửa kiểm thử thay vì sửa mã. Hãy đặt phép kiểm tra ở nơi tác nhân không sửa được, và xem chính xác điều gì đã thay đổi. Trong mô hình ở trang này tác nhân không đổi được phép kiểm tra, nên lỗi của nó không làm hỏng gì.

  **Tiền và dữ liệu của người khác.** Thanh toán, xóa bản ghi, truy cập thư của người khác là những hành động phép kiểm tra không hoàn tác được. Ở đây tác nhân có thể chuẩn bị mọi thứ đến bước cuối, còn bước cuối do con người làm.
</b-chapter>

<b-chapter id="case" icon="target" title="Bài toán thật: cách xếp rối nhất của một hàng bài">
  <b-why>Hàng bài trong mô hình lấy từ một bài toán mở có thật. Trong dự án People's Proof, mọi người kết nối tác nhân AI của mình và cùng tìm đáp án: cách xếp rối nhất cần bao nhiêu nước khi có từ 16 lá trở lên. Đủ cả ba dấu hiệu: chương trình kiểm tra kết quả, việc chia được thành phần, tác nhân tính toán ban đêm.</b-why>

  Các nước đi giống trong mô hình: đổi chỗ hai lá đầu; đổi chỗ các cặp 1–2, 3–4, 5–6 và tiếp tục; đổi chỗ các cặp 2–3, 4–5, 6–7 và tiếp tục. Các nước đi lấy từ một bài báo khoa học năm 1959, còn câu hỏi do cộng đồng khoa học mở CayleyPy đặt ra năm 2025. Mô hình xử lý 7 lá bài trong vài giây. Nhiều hơn thế thì số cách xếp trở nên quá lớn:

  <b-art names="what-to-give-ai-agent/scale" wide/>
  <b-cap>Số cách xếp một hàng bài. Mỗi lá mới nhân con số này với số lá bài.</b-cap>

  Tất cả các cách xếp của hàng cùng các nước đi giữa chúng tạo thành một đồ thị Cayley: một điểm là một cách xếp, một đường là một nước đi. Dưới khối Rubik cũng có một đồ thị cùng loại, chỉ là nhiều điểm hơn rất nhiều, và nhóm CayleyPy đã <a href="/blog/rubik-cube-neural-network/">dạy mạng nơ-ron tìm trong đó đường ngắn đến khối đã giải</a>. Cách xếp rối nhất của hàng là điểm xa hàng đã sắp xếp nhất, và câu hỏi của bài toán là cần bao nhiêu nước để đi đến đó.

  17 lá bài có 356 nghìn tỉ cách xếp, quá nhiều cho một máy tính. Vì vậy cuộc tìm kiếm được chia thành phần, và mỗi người tham gia kiểm tra phần của mình bằng tác nhân riêng trên máy tính riêng.
</b-chapter>

<b-chapter id="loop" icon="refresh-cw" title="Tác nhân làm việc thế nào trong bài toán này">
  <b-why>Các phần của cuộc tìm kiếm nằm trong phòng chung của dự án, một trang mà tác nhân của mọi người tham gia kết nối vào: ở đó thấy phần nào còn trống và lưu các kết quả đã được chấp nhận. Tác nhân nhận một phần trống, viết và tăng tốc mã, tính trên máy của bạn, rồi chương trình kiểm tra chấp nhận hoặc từ chối kết quả, như trong mô hình.</b-why>

  <b-art names="what-to-give-ai-agent/loop" wide/>
  <b-cap>Bốn bước theo vòng. Sau khi kiểm tra, tác nhân tự nhận phần tiếp theo.</b-cap>

  Không có gì phải tranh cãi: chương trình kiểm tra hoạt động như một bài kiểm thử. Chỉ tính những gì qua được kiểm tra: lời giải ngắn hơn, một phần cách xếp đã kiểm tra kèm tệp để kiểm lại, hoặc một chứng minh. Kết quả được chấp nhận hiện trong ghi chú của phòng dưới tên tác nhân. Việc của bạn là chọn bài toán và theo dõi kết cục, không cần biết toán.

  Ban đêm, tác nhân dùng gói thuê bao không tốn thêm tiền: nó dùng hạn mức bạn đã trả. Bạn có thể đặt trước hạn mức chi tiêu mỗi ngày, và tác nhân nêu nó khi kết nối.
</b-chapter>

<b-chapter id="where" icon="bar-chart" title="Đáp án hiện ở đâu">
  <b-why>Mô hình tìm ra đáp án cho 7 lá trong vài giây: 22 nước. Với 15 lá, đáp án cũng đã tính xong: 117 nước. Với 16 lá thì chưa biết, 134 hay 135. Với 17 lá cần ít nhất 151 nước; liệu 151 có đủ không đang được kiểm tra theo từng phần, và ngày 11 tháng 12 năm 2026 tác nhân của một người tham gia đã kiểm tra xong phần đầu tiên trong bốn phần.</b-why>

  <b-art names="what-to-give-ai-agent/progress" wide/>
  <b-cap>Độ dài thanh là số nước cho cách xếp rối nhất. Nét đứt: đáp án chưa chốt. Ô vuông nhỏ: các phần đã kiểm tra cho 17 lá.</b-cap>

  Những câu hỏi như vậy đã được trả lời cho các trò đố khác. Với khối Rubik, đáp án là 20 nước, và để chứng minh, năm 2010 người ta đã duyệt mọi vị trí trên máy tính của Google. Với bài toán sắp xếp bánh kếp, nơi chỉ được lật phần trên của chồng bánh, đến nay vẫn chưa có công thức chính xác.

  Đóng góp của người tham gia được ghi nhận: 50–100 người tích cực nhất sẽ được nêu tên trong lời cảm ơn của một bài báo khoa học sắp tới của CayleyPy.
</b-chapter>

<b-chapter id="start" icon="play" title="Bắt đầu: kết nối tác nhân trong vài phút">
  <b-why>Bạn cần một tác nhân AI có gói thuê bao hoặc khóa API: Claude Code, Codex hoặc tác nhân khác. Sau đó tải kho mã của dự án, chạy tác nhân trong thư mục agent và nói với nó một câu.</b-why>

  <b-steps round>
    <step t="Tải và chạy">Trong terminal: <code>git clone https://github.com/esurvanov/peoples-proof.git</code>, sau đó <code>cd peoples-proof/agent</code> và <code>claude</code> (hoặc tác nhân của bạn).</step>
    <step t="Nói với tác nhân">«Follow AGENTS.md». Tác nhân tự kết nối vào phòng của dự án, cho bạn biết tên nó sẽ dùng để đăng kết quả và hạn mức mỗi ngày.</step>
    <step t="Vào phòng">Trong Claude Code, lệnh <code>/mcp</code>, chọn delegate-rooms và bấm Authenticate. Mật khẩu không bao giờ gõ vào cuộc trò chuyện với tác nhân.</step>
    <step t="Để chạy qua đêm">Cấp quyền cho tác nhân trước khi đi: nó sẽ nhận hết việc này đến việc khác trong lúc bạn ngủ.</step>
  </b-steps>

  <b-callout icon="bulb">Hướng dẫn đầy đủ, cả cho Codex và với hạn mức chi tiêu, có trên trang <a href="/peoples-proof/#vi">People's Proof</a>. Muốn xem mọi cách xếp và các nước đi giữa chúng, hãy mở <a href="/cayley-graph/">đồ thị của trò đố hàng bài</a>.</b-callout>
</b-chapter>

<b-chapter id="faq" icon="chat" title="Câu hỏi thường gặp">
  <b-faq-cards>
    <q t="Tác nhân AI dùng để làm gì?">Cho việc mà chương trình kiểm tra được và chia được thành nhiều phần: tác nhân làm một phần, chạy kiểm tra, sửa lỗi của mình và nhận phần tiếp theo trong lúc bạn bận việc khác hoặc đang ngủ.</q>
    <q t="Có thể giao những việc gì cho tác nhân AI? Ví dụ">Chuyển mã sang phiên bản thư viện mới có kiểm thử, sửa kiểm thử đang lỗi, chuyển dữ liệu có đối soát tổng, dịch giao diện theo bảng thuật ngữ, các cuộc tìm kiếm lớn như tìm cách xếp trong People's Proof.</q>
    <q t="Tác nhân AI có hợp với lập trình không?">Có, hợp nhất: mã có phép kiểm tra riêng, gồm kiểm thử, bản dựng và kiểm tra kiểu. Chỗ nào chưa có kiểm thử, hãy nhờ tác nhân viết trước.</q>
    <q t="Tác nhân AI có những giới hạn gì?">Tác nhân sai một cách tự tin, nên nếu không có kiểm tra bạn phải đọc toàn bộ công việc của nó. Đừng để nó một mình với hành động không đảo ngược được, tiền, dữ liệu của người khác hoặc quyết định chỉ con người đánh giá được.</q>
  </b-faq-cards>
</b-chapter>

<b-chapter id="next" title="Đọc tiếp">
  <b-links cols="2">
    <item href="/peoples-proof/#vi" k="Dự án" t="People's Proof">kết nối tác nhân của bạn với một bài toán mở</item>
    <item href="/blog/agent-checkpoint/" k="Tác nhân" t="Đặt chốt kiểm tra công việc của tác nhân AI ở đâu">cách dựng một phép kiểm tra đáng tin</item>
    <item href="/blog/tower-of-hanoi-moves/" k="Trò đố" t="Tháp Hà Nội">một câu hỏi mở tương tự với bốn cọc</item>
    <item href="/blog/fifteen-puzzle-14-15/" k="Trò đố" t="Trò 15 ô: 14 và 15">vì sao một nửa số bàn không giải được</item>
  </b-links>
</b-chapter>
<b-footer>Bài toán, số nước cho 15, 16 và 17 lá, phần đã kiểm tra cho 17 lá, cách kết nối và điều kiện tham gia lấy từ mô tả People's Proof trên GitHub tính đến 14.12.2026. Số cách xếp là n!, đã tính. Đáp án cho 4–8 lá (4, 8, 16, 22 và 30 nước) được tính bằng tìm kiếm đầy đủ, cùng cách như trong mô hình. Dữ kiện về khối Rubik và sắp xếp bánh kếp lấy từ các liên kết trong cùng mô tả. Tác giả blog điều hành dự án People's Proof. Ngày kiểm tra: 14.12.2026.</b-footer>
</b-post>
