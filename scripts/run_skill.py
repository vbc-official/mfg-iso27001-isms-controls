#!/usr/bin/env python3
"""Python runner and input validator for mfg-iso27001-isms-controls."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "282",
  "slug": "mfg-iso27001-isms-controls",
  "title": "Triển khai Hệ thống quản lý an toàn thông tin ISO/IEC 27001",
  "description": "Xây dựng Hệ thống quản lý an toàn thông tin (ISMS) theo chuẩn ISO/IEC 27001:2022, đánh giá rủi ro tài sản thông tin, thiết lập Bảng tuyên bố áp dụng (SoA) với 93 biện pháp kiểm soát Annex A và bảo vệ bí mật sản xuất.",
  "category": "Sản xuất, Chất lượng, ISO & An toàn",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Phạm vi ISMS và sơ đồ hạ tầng",
      "detail": "Các phòng ban, hệ thống IT (Server, ERP, Email), mạng sản xuất OT và địa điểm vật lý cần bảo vệ."
    },
    {
      "field": "Danh mục tài sản thông tin",
      "detail": "Bản vẽ CAD, công thức sản xuất, dữ liệu khách hàng, mã nguồn, thiết bị đầu cuối, hệ thống camera và nhân sự."
    },
    {
      "field": "Chính sách IT hiện tại",
      "detail": "Quy định mật khẩu, sao lưu dữ liệu (Backup), kiểm soát USB/thiết bị ngoại vi và phân quyền truy cập hiện có."
    },
    {
      "field": "Yêu cầu pháp lý và hợp đồng (NDA)",
      "detail": "Các điều khoản bảo mật đã ký với khách hàng và quy định pháp luật liên quan đến dữ liệu."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định phạm vi ISMS và kiểm kê tài sản thông tin (Information Asset Inventory)",
      "actions": [
        "Khoanh vùng rõ ranh giới vật lý và logic của hệ thống ISMS (ví dụ: Khối văn phòng, Phòng R&D, Phòng Server và Khu vực sản xuất mẫu bảo mật).",
        "Lập danh mục tài sản thông tin, chỉ định Chủ sở hữu tài sản (Asset Owner) và phân loại mức độ mật (Công khai, Nội bộ, Mật, Tuyệt mật)."
      ]
    },
    {
      "stepTitle": "Đánh giá rủi ro an toàn thông tin (Risk Assessment & Treatment)",
      "actions": [
        "Xác định mối đe dọa (Threat) và lỗ hổng (Vulnerability) đối với từng tài sản trọng yếu (ví dụ: rò rỉ bản vẽ qua USB, mất dữ liệu do Ransomware, truy cập trái phép vào xưởng).",
        "Chấm điểm mức độ rủi ro (Khả năng xảy ra x Tác động) và lập Kế hoạch xử lý rủi ro (Risk Treatment Plan) cho các rủi ro vượt ngưỡng chấp nhận."
      ]
    },
    {
      "stepTitle": "Lập Bảng tuyên bố áp dụng (Statement of Applicability - SoA)",
      "actions": [
        "Rà soát toàn bộ 93 biện pháp kiểm soát trong Annex A của ISO/IEC 27001:2022 (37 Tổ chức, 8 Con người, 14 Vật lý, 34 Công nghệ).",
        "Ghi rõ biện pháp nào được áp dụng, lý do lựa chọn hoặc lý do loại trừ (nếu có) và trạng thái triển khai thực tế."
      ]
    },
    {
      "stepTitle": "Triển khai các biện pháp kiểm soát kỹ thuật, vật lý và con người",
      "actions": [
        "Thiết lập kiểm soát vật lý: Thẻ từ ra vào khu vực nhạy cảm, khóa phòng Server, cấm chụp ảnh/mang điện thoại vào khu vực sản xuất hàng bảo mật.",
        "Thiết lập kiểm soát công nghệ & con người: Phân quyền tối thiểu (Least Privilege), MFA, khóa cổng USB, sao lưu 3-2-1, ký cam kết bảo mật NDA và đào tạo chống Phishing."
      ]
    },
    {
      "stepTitle": "Giám sát sự cố, diễn tập ứng cứu và đánh giá nội bộ ISMS",
      "actions": [
        "Thiết lập quy trình báo cáo và ứng phó sự cố an toàn thông tin, tổ chức diễn tập khôi phục dữ liệu (Backup Restore Drill) định kỳ.",
        "Thực hiện đánh giá nội bộ ISMS, rà soát lại rủi ro hàng năm và tổ chức họp Xem xét của lãnh đạo."
      ]
    }
  ],
  "rules": [
    "Điểm rủi ro = Xác suất xảy ra (Likelihood, 1-5) x Mức độ tác động lên tính Bảo mật - Toàn vẹn - Sẵn sàng (CIA Impact, 1-5).",
    "Nguyên tắc sao lưu 3-2-1: Có ít nhất 3 bản sao dữ liệu, lưu trên 2 loại phương tiện khác nhau, trong đó có 1 bản lưu ngoại tuyến (Offline/Offsite) để chống Ransomware.",
    "Bảng SoA (Statement of Applicability) là tài liệu bắt buộc phải có và phải khớp 100% với Kế hoạch xử lý rủi ro."
  ],
  "pitfalls": [
    "Chỉ tập trung vào bộ phận IT mà bỏ quên an toàn vật lý tại xưởng sản xuất (như tài liệu in bản vẽ vứt bừa bãi, không khóa tủ hồ sơ, khách tham quan đi tự do).",
    "Áp dụng danh mục 93 biện pháp của ISO 27001:2022 nhưng lại dùng mẫu cũ 114 biện pháp của phiên bản 2013.",
    "Có chính sách Backup dữ liệu nhưng chưa bao giờ chạy thử nghiệm phục hồi (Restore Test) để biết bản sao lưu có dùng được hay không."
  ],
  "checklist": [
    "Chính sách An toàn thông tin tổng thể và Phạm vi áp dụng ISMS.",
    "Danh mục tài sản thông tin (Asset Register) có phân loại mức độ mật và chủ sở hữu.",
    "Báo cáo Đánh giá rủi ro và Kế hoạch xử lý rủi ro (Risk Assessment & Treatment Plan).",
    "Bảng Tuyên bố áp dụng (Statement of Applicability - SoA) theo đúng 93 kiểm soát Annex A ISO/IEC 27001:2022.",
    "Bộ quy định kiểm soát truy cập, sao lưu, ứng phó sự cố và biên bản diễn tập phục hồi dữ liệu."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
