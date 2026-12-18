#!/bin/bash
# 自定义 ast-grep 规则扫描（规则文件见 .rules/*.yml）。
# 旧版脚本引用了从未纳入仓库的 supabase-google-sso / useAuth / authProvider 规则，
# 且 ast-grep 不是项目依赖、没装时会直接报错让 `npm run lint` 失败。
# 现在：只扫描实际存在的规则文件；未安装 ast-grep 时跳过并提示（退出码 0）。
set -u

if ! command -v ast-grep >/dev/null 2>&1; then
    echo "[rules] 未安装 ast-grep，跳过自定义规则扫描（brew install ast-grep 可启用）"
    exit 0
fi

status=0
for rule in .rules/SelectItem.yml .rules/contrast.yml; do
    if [ -f "$rule" ]; then
        ast-grep scan -r "$rule" || status=1
    fi
done

exit $status
