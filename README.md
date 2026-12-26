# 戏中人 · 可交互原型与产品提案

让作者把自己的故事变成读者能走进去、说话算数的互动世界：不打断、不偷改、不黑箱、不走样。面向产品团队与互动叙事作者。

版本 v1.1 · 2026-12-26 · [在线试玩](https://yuhangzhang068-afk.github.io/otherline/app/)

![广场首屏](docs/images/square.png)

| 功能全景 | 入戏互动 | 剧透拦截 | 设定书 |
|---|---|---|---|
| ![](docs/images/panorama.png) | ![](docs/images/play.png) | ![](docs/images/guard.png) | ![](docs/images/create.png) |

## 打开

离线可用，无需账号或密钥。macOS：

```bash
open app/index.html
```

其他系统双击 `app/index.html`。

## 能做什么

- 开场《末班车》：把车票拖给她对质，看她改口。
- 读者端：两部虚构示例作品《雨夜便利店》《末班地铁》，问话、出示线索、看角色改口、给出判断、走到结局；设定依据查看、剧透拦截。
- 创作端：把文字编成设定书，并做六项校验。
- [功能全景](docs/FEATURES.md)：22 个功能图块。
- [提案书](proposal/proposal.pdf) · [一页纸](proposal/onepager.pdf) · [读者痛点聚类](docs/PAIN_POINTS.md)

当前阶段的对话为本地脚本演示，付费流程为演示入口，数据为示例数据。

## 技术亮点

- 确定性引擎决定事实、证据与后果，每句回应可查依据。
- 发布前结构校验：无软锁、线索可达、角色不越权。
- 可安装的 PWA，资源全部随包，离线可玩。
- 插画由 AI 图像模型生成，开发过程使用 AI 编码工具。

## 后续方向

单作者试点，扩到多位作者；接入真实模型；语音与跨作品联动。

## 许可

保留所有权利，见 [LICENSE](LICENSE)。随附字体按 SIL OFL 1.1 授权，见 `docs/licenses/`。
