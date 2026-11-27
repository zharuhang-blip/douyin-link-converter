# 抖音链接转换器

把罗盘短视频详情链接里的 `video_id` 提取出来，自动拼成抖音精选播放地址。

**在线网页：** https://zharuhang-blip.github.io/douyin-link-converter/

也提供 **Chrome / Edge 浏览器扩展**（`extension/` 目录）。

## 网页用法

1. 打开上方在线地址，或本地打开 `index.html`
2. 粘贴罗盘链接，例如：

```
https://compass.jinritemai.com/shop/short-video-detail?account_type=1&video_id=7712458829769854218&is_ecom=true
```

3. 自动得到：

```
https://www.douyin.com/jingxuan?modal_id=7712458829769854218
```

## 安装浏览器扩展

1. 打开 Chrome / Edge，地址栏进入 `chrome://extensions` 或 `edge://extensions`
2. 打开右上角「开发者模式」
3. 点「加载已解压的扩展程序」
4. 选择本仓库里的 `extension` 文件夹

### 扩展功能

- 点击工具栏图标：粘贴链接转换，或「用当前页」一键转换
- 右键选中文本 / 链接：「转为抖音精选链接」
- 在罗盘页面右键：「当前页转为抖音精选」
- 快捷键：`Alt+Shift+D`（当前标签页转换并打开）

## 规则

- 优先读取 URL 查询参数 `video_id`
- 也支持纯数字 ID
- 全部在浏览器本地完成，不上传任何数据

## 本地预览网页

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`

## License

MIT
