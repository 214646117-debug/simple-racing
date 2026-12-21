# 🏁 Simple Racing

> 一款纯前端、零依赖、单文件即可游玩的双人竞速网页小游戏。Canvas 2D 渲染，打开浏览器就能跑。

![status](https://img.shields.io/badge/status-playable-brightgreen) ![tech](https://img.shields.io/badge/tech-Vanilla%20JS%20%2B%20Canvas-blue) ![size](https://img.shields.io/badge/size-1%20file%20%E2%9D%97-orange) [![license](https://img.shields.io/badge/license-MIT-green)](#license)

## ✨ 亮点

- **零构建、零依赖**：全部代码内联在一个 `index.html` 里，不装任何东西，双击即玩。
- **双人竞速**：本地同屏对战，比谁先冲线、谁吃的金币多。
- **多赛道多风景**：山林、海岸、落日峡谷、城市夜景，搭配经典公路、高速长直道、连续短弯、纯直线。
- **三辆赛车可选**：闪电方程式 / 海风跑车 / 山野越野车，手感各异。
- **10 个关卡地图**，逐关解锁，越往后越考验走线。
- **车辆改装系统**：车身配色、轮胎、尾翼等零件独立保存，点击即可装车。
- **漂移 / 氮气 / 翻滚台**：转向漂移提速，氮气爆发 50%，绿色双箭头翻滚台飞越路障。

## 🎮 操作

| 按键 | 动作 |
| --- | --- |
| `A` / `D`（或屏幕左右箭头） | 手动转向，松开直行 |
| `W` | 转向时漂移提速 |
| `S` | 开启氮气（提速 50%，最长 2 秒） |
| `空格` | 暂停 |

- 擦边会减速；地面撞障碍掉一颗心。
- 金币充 50%、蓝币充 25%，每格可加速 0.5 秒；两种币每枚均得 10 分。
- 路程结束前达标即可过关，首次通关随机解锁一个新零件。

## 🚀 本地运行

直接用浏览器打开 `index.html`，或在当前目录启动一个静态服务器：

```bash
python3 -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 🕹️ 在线试玩

> 仓库开启 GitHub Pages 后，可在下方地址直接游玩（发布后生效）。

## 🛠️ 技术实现

- HTML / CSS / 原生 JavaScript，内联于单个 `index.html`
- Canvas 2D 渲染道路、车辆、金币与特效
- 无外部资源请求、无框架、无打包步骤
- 改装与解锁进度保存在本地

## 📁 目录结构

```
simple-racing/
├── index.html   # 游戏全部代码（结构 + 样式 + 逻辑）
└── README.md    # 项目介绍
```

## 🤝 欢迎参与

觉得有意思的话，欢迎点一颗 ⭐ 收藏；提 Issue、Fork 或提交 PR 都非常感谢！

## 📄 License

MIT
