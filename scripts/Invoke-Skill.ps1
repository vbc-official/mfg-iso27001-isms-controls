<#
.SYNOPSIS
PowerShell runner for standalone skill repository mfg-iso27001-isms-controls.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mfg-iso27001-isms-controls'
)

$ErrorActionPreference = 'Stop'
$SkillId = '282'
$SkillSlug = 'mfg-iso27001-isms-controls'
$RepoUrl = 'https://github.com/vbc-official/mfg-iso27001-isms-controls.git'

$RequiredInputs = @(
    @{ Field = 'Phạm vi ISMS và sơ đồ hạ tầng'; Detail = 'Các phòng ban, hệ thống IT (Server, ERP, Email), mạng sản xuất OT và địa điểm vật lý cần bảo vệ.' },
    @{ Field = 'Danh mục tài sản thông tin'; Detail = 'Bản vẽ CAD, công thức sản xuất, dữ liệu khách hàng, mã nguồn, thiết bị đầu cuối, hệ thống camera và nhân sự.' },
    @{ Field = 'Chính sách IT hiện tại'; Detail = 'Quy định mật khẩu, sao lưu dữ liệu (Backup), kiểm soát USB/thiết bị ngoại vi và phân quyền truy cập hiện có.' },
    @{ Field = 'Yêu cầu pháp lý và hợp đồng (NDA)'; Detail = 'Các điều khoản bảo mật đã ký với khách hàng và quy định pháp luật liên quan đến dữ liệu.' }
)
$Checklist = @(
    'Chính sách An toàn thông tin tổng thể và Phạm vi áp dụng ISMS.',
    'Danh mục tài sản thông tin (Asset Register) có phân loại mức độ mật và chủ sở hữu.',
    'Báo cáo Đánh giá rủi ro và Kế hoạch xử lý rủi ro (Risk Assessment & Treatment Plan).',
    'Bảng Tuyên bố áp dụng (Statement of Applicability - SoA) theo đúng 93 kiểm soát Annex A ISO/IEC 27001:2022.',
    'Bộ quy định kiểm soát truy cập, sao lưu, ứng phó sự cố và biên bản diễn tập phục hồi dữ liệu.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Triển khai Hệ thống quản lý an toàn thông tin ISO/IEC 27001'
            Category = 'Sản xuất, Chất lượng, ISO & An toàn'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
