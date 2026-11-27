# 抖音链接转换器

把罗盘短视频详情链接里的 `video_id` 提取出来，自动拼成抖音精选播放地址。

**在线使用：** https://zharuhang-blip.github.io/douyin-link-converter/

## 用法

1. 打开上方在线地址，或本地打开 `index.html`
2. 粘贴类似下面的罗盘链接：

```
https://compass.jinritemai.com/shop/short-video-detail?account_type=1&video_id=7712458829769854218&is_ecom=true
```

3. 自动得到：

```
https://www.douyin.com/jingxuan?modal_id=7712458829769854218
```

也可点「从剪贴板粘贴」一键粘贴并复制结果；或点「打开链接」直接跳转。

## 规则

- 优先读取 URL 查询参数 `video_id`
- 也支持纯数字 ID
- 全部在浏览器本地完成，不上传任何数据

## 本地预览

```bash
# 任选其一
python3 -m http.server 8080
# 或
npx --yes serve .
```

然后访问 `http://localhost:8080`

## License

MIT
