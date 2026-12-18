#!/bin/bash
# 构建冒烟测试：产物写到独立的 dist-check/（.gitignore 已忽略），不覆盖 dist/，
# 也不影响 prerender 依赖的 dist/index.html 空壳。
# 旧版硬编码了容器路径 /workspace/.dist（本地无法写入），且 --minify false 与生产构建不一致。
OUTPUT=$(npx vite build --logLevel error --outDir dist-check 2>&1)
EXIT_CODE=$?

if [ $EXIT_CODE -ne 0 ]; then
    echo "$OUTPUT"
fi

exit $EXIT_CODE
