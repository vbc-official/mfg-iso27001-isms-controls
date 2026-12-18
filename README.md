# Triển khai Hệ thống quản lý an toàn thông tin ISO/IEC 27001

> **Nhóm chuyên môn:** Sản xuất, Chất lượng, ISO & An toàn | **Kho độc lập:** `vbc-official/mfg-iso27001-isms-controls` | **Giấy phép:** MIT

Xây dựng Hệ thống quản lý an toàn thông tin (ISMS) theo chuẩn ISO/IEC 27001:2022, đánh giá rủi ro tài sản thông tin, thiết lập Bảng tuyên bố áp dụng (SoA) với 93 biện pháp kiểm soát Annex A và bảo vệ bí mật sản xuất.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Triển khai Hệ thống quản lý an toàn thông tin ISO/IEC 27001** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 5 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Nhà máy gia công cho khách hàng quốc tế (đặc biệt ngành điện tử, phần mềm nhúng, ô tô, y tế) yêu cầu bảo mật bản vẽ kỹ thuật, công thức và dữ liệu khách hàng.
- Doanh nghiệp cần chuẩn hóa an toàn mạng nhà máy (IT/OT), phân quyền ERP/MES và phòng chống mã độc tống tiền (Ransomware).
- Chuẩn bị hồ sơ chứng nhận ISO/IEC 27001:2022 hoặc vượt qua kỳ đánh giá bảo mật của đối tác chuỗi cung ứng.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mfg-iso27001-isms-controls` để thực hiện: Triển khai Hệ thống quản lý an toàn thông tin ISO/IEC 27001."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Triển khai Hệ thống quản lý an toàn thông tin ISO/IEC 27001."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Triển khai Hệ thống quản lý an toàn thông tin ISO/IEC 27001."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Tiêu chuẩn quốc tế ISO/IEC 27001:2022 (phiên bản mới nhất với 93 biện pháp kiểm soát trong Phụ lục A chia làm 4 nhóm: Tổ chức, Con người, Vật lý, Công nghệ).
- Tiêu chuẩn ISO/IEC 27002:2022 hướng dẫn chi tiết triển khai các biện pháp kiểm soát an toàn thông tin.
- Luật An toàn thông tin mạng 86/2015/QH13, Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 & Nghị định 356/2025/NĐ-CP tại Việt Nam.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Phạm vi ISMS và sơ đồ hạ tầng** | Các phòng ban, hệ thống IT (Server, ERP, Email), mạng sản xuất OT và địa điểm vật lý cần bảo vệ. |
| **Danh mục tài sản thông tin** | Bản vẽ CAD, công thức sản xuất, dữ liệu khách hàng, mã nguồn, thiết bị đầu cuối, hệ thống camera và nhân sự. |
| **Chính sách IT hiện tại** | Quy định mật khẩu, sao lưu dữ liệu (Backup), kiểm soát USB/thiết bị ngoại vi và phân quyền truy cập hiện có. |
| **Yêu cầu pháp lý và hợp đồng (NDA)** | Các điều khoản bảo mật đã ký với khách hàng và quy định pháp luật liên quan đến dữ liệu. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Phạm vi ISMS và sơ đồ hạ tầng": "<Các phòng ban, hệ thống IT (Server, ERP, Email),>",
  "Danh mục tài sản thông tin": "<Bản vẽ CAD, công thức sản xuất, dữ liệu khách hà>",
  "Chính sách IT hiện tại": "<Quy định mật khẩu, sao lưu dữ liệu (Backup), kiể>",
  "Yêu cầu pháp lý và hợp đồng (NDA)": "<Các điều khoản bảo mật đã ký với khách hàng và q>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định phạm vi ISMS và kiểm kê tài sản thông tin (Information Asset Inventory)
  - Khoanh vùng rõ ranh giới vật lý và logic của hệ thống ISMS (ví dụ: Khối văn phòng, Phòng R&D, Phòng Server và Khu vực sản xuất mẫu bảo mật).
  - Lập danh mục tài sản thông tin, chỉ định Chủ sở hữu tài sản (Asset Owner) và phân loại mức độ mật (Công khai, Nội bộ, Mật, Tuyệt mật).

### Bước 2: Đánh giá rủi ro an toàn thông tin (Risk Assessment & Treatment)
  - Xác định mối đe dọa (Threat) và lỗ hổng (Vulnerability) đối với từng tài sản trọng yếu (ví dụ: rò rỉ bản vẽ qua USB, mất dữ liệu do Ransomware, truy cập trái phép vào xưởng).
  - Chấm điểm mức độ rủi ro (Khả năng xảy ra x Tác động) và lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) cho các rủi ro vượt ngưỡng chấp nhận.

### Bước 3: Lập Bảng tuyên bố áp dụng (Statement of Applicability - SoA)
  - Rà soát toàn bộ 93 biện pháp kiểm soát trong Annex A của ISO/IEC 27001:2022 (37 Tổ chức, 8 Con người, 14 Vật lý, 34 Công nghệ).
  - Ghi rõ biện pháp nào được áp dụng, lý do lựa chọn hoặc lý do loại trừ (nếu có) và trạng thái triển khai thực tế.

### Bước 4: Triển khai các biện pháp kiểm soát kỹ thuật, vật lý và con người
  - Thiết lập kiểm soát vật lý: Thẻ từ ra vào khu vực nhạy cảm, khóa phòng Server, cấm chụp ảnh/mang điện thoại vào khu vực sản xuất hàng bảo mật.
  - Thiết lập kiểm soát công nghệ & con người: Phân quyền tối thiểu (Least Privilege), MFA, khóa cổng USB, sao lưu 3-2-1, ký cam kết bảo mật NDA và đào tạo chống Phishing.

### Bước 5: Giám sát sự cố, diễn tập ứng cứu và đánh giá nội bộ ISMS
  - Thiết lập quy trình báo cáo và ứng phó sự cố an toàn thông tin, tổ chức diễn tập khôi phục dữ liệu (Backup Restore Drill) định kỳ.
  - Thực hiện đánh giá nội bộ ISMS, rà soát lại rủi ro hàng năm và tổ chức họp Xem xét của lãnh đạo.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Điểm rủi ro = Xác suất xảy ra (Likelihood, 1-5) x Mức độ tác động lên tính Bảo mật - Toàn vẹn - Sẵn sàng (CIA Impact, 1-5).
- Nguyên tắc sao lưu 3-2-1: Có ít nhất 3 bản sao dữ liệu, lưu trên 2 loại phương tiện khác nhau, trong đó có 1 bản lưu ngoại tuyến (Offline/Offsite) để chống Ransomware.
- Bảng SoA (Statement of Applicability) là tài liệu bắt buộc phải có và phải khớp 100% với Kế hoạch xử lý rủi ro.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Chỉ tập trung vào bộ phận IT mà bỏ quên an toàn vật lý tại xưởng sản xuất (như tài liệu in bản vẽ vứt bừa bãi, không khóa tủ hồ sơ, khách tham quan đi tự do).
- [!] Áp dụng danh mục 93 biện pháp của ISO 27001:2022 nhưng lại dùng mẫu cũ 114 biện pháp của phiên bản 2013.
- [!] Có chính sách Backup dữ liệu nhưng chưa bao giờ chạy thử nghiệm phục hồi (Restore Test) để biết bản sao lưu có dùng được hay không.

### Checklist đầu ra bắt buộc
- [ ] Chính sách An toàn thông tin tổng thể và Phạm vi áp dụng ISMS.
- [ ] Danh mục tài sản thông tin (Asset Register) có phân loại mức độ mật và chủ sở hữu.
- [ ] Báo cáo Đánh giá rủi ro và Kế hoạch xử lý rủi ro (Risk Assessment & Treatment Plan).
- [ ] Bảng Tuyên bố áp dụng (Statement of Applicability - SoA) theo đúng 93 kiểm soát Annex A ISO/IEC 27001:2022.
- [ ] Bộ quy định kiểm soát truy cập, sao lưu, ứng phó sự cố và biên bản diễn tập phục hồi dữ liệu.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mfg-iso27001-isms-controls.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mfg-iso27001-isms-controls` (Windows) hoặc `~/.gemini/config/plugins/mfg-iso27001-isms-controls` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mfg-iso27001-isms-controls/` vào `.agents/skills/mfg-iso27001-isms-controls` hoặc `.claude/skills/mfg-iso27001-isms-controls`.

### Cấu trúc tệp trong Repository
```text
mfg-iso27001-isms-controls/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mfg-iso27001-isms-controls/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
