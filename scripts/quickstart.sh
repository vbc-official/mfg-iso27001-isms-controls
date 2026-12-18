#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="282"
SKILL_SLUG="mfg-iso27001-isms-controls"
REPO_URL="https://github.com/vbc-official/mfg-iso27001-isms-controls.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Phạm vi ISMS và sơ đồ hạ tầng" "Các phòng ban, hệ thống IT (Server, ERP, Email), mạng sản xuất OT và địa điểm vật lý cần bảo vệ."
  printf '  - %s: %s\n' "Danh mục tài sản thông tin" "Bản vẽ CAD, công thức sản xuất, dữ liệu khách hàng, mã nguồn, thiết bị đầu cuối, hệ thống camera và nhân sự."
  printf '  - %s: %s\n' "Chính sách IT hiện tại" "Quy định mật khẩu, sao lưu dữ liệu (Backup), kiểm soát USB/thiết bị ngoại vi và phân quyền truy cập hiện có."
  printf '  - %s: %s\n' "Yêu cầu pháp lý và hợp đồng (NDA)" "Các điều khoản bảo mật đã ký với khách hàng và quy định pháp luật liên quan đến dữ liệu."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Chính sách An toàn thông tin tổng thể và Phạm vi áp dụng ISMS."
  printf '%s\n' "2. [ ] Danh mục tài sản thông tin (Asset Register) có phân loại mức độ mật và chủ sở hữu."
  printf '%s\n' "3. [ ] Báo cáo Đánh giá rủi ro và Kế hoạch xử lý rủi ro (Risk Assessment & Treatment Plan)."
  printf '%s\n' "4. [ ] Bảng Tuyên bố áp dụng (Statement of Applicability - SoA) theo đúng 93 kiểm soát Annex A ISO/IEC 27001:2022."
  printf '%s\n' "5. [ ] Bộ quy định kiểm soát truy cập, sao lưu, ứng phó sự cố và biên bản diễn tập phục hồi dữ liệu."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
