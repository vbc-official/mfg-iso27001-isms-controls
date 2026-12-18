import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
