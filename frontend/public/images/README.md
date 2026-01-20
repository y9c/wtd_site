# 图片资源说明

本目录包含从原始网站 (srils.ac.cn) 下载的所有图片资源。

## 已下载的图片列表 (共14张，总计6.7MB)

### Logo和图标
- `58047374.png` (32K) - Logo图片
- `微信截图_20250709174003.png` (5.7K) - 微信截图（可能是favicon）
- `code.png` (9.7K) - 二维码图片

### Banner和大型图片
- `58053663.png` (48K) - Banner图片1
- `58058755.png` (47K) - Banner图片2
- `58324932.png` (530K) - 大型Banner图片
- `58313648.png` (215K) - 内容图片

### 研究方向相关图片（从CSS提取）
- `58492715.png` (1.3M) - 研究方向图片1
- `58492738.png` (1.5M) - 研究方向图片2
- `58492739.png` (1.6M) - 研究方向图片3
- `58492740.png` (1.5M) - 研究方向图片4

### 其他
- `52576960.png` (2.5K) - 背景图片
- `videodefault.png` (23K) - 视频默认图片
- `logo.png` (238 bytes) - 旧logo（可能无效）

## 使用方法

在React组件中使用这些图片：

```jsx
// 方法1: 直接使用路径
<img src="/images/58047374.png" alt="Logo" />

// 方法2: 使用import（推荐）
import logo from '/images/58047374.png';
<img src={logo} alt="Logo" />
```

## 图片用途建议

- `58047374.png` - 网站Logo，用于Header
- `58324932.png` - 主页Hero区域背景
- `58492715.png`, `58492738.png`, `58492739.png`, `58492740.png` - 研究方向卡片图片
- `code.png` - 二维码，用于联系页面
- `videodefault.png` - 视频播放器默认图片

## 下载脚本

如需重新下载所有图片，运行：

```bash
./scripts/download_all_images.sh
```

## 注意事项

- 所有图片已从原始网站下载并保存在本地
- 图片路径使用 `/images/` 前缀（相对于public目录）
- 建议在生产环境中优化图片大小以提高加载速度
