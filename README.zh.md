<div align="center">

# Instagram Followers Control Panel by Maslyon

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · **中文** · [Русский](README.ru.md)

![License: MIT](https://img.shields.io/badge/license-MIT-e1306c) ![Version](https://img.shields.io/badge/version-2.0.0-8a3ab9) ![Chrome extension](https://img.shields.io/badge/Chrome-Manifest%20V3-f9a03f) ![Languages](https://img.shields.io/badge/languages-7-1f883d) ![No tracking](https://img.shields.io/badge/tracking-none-555)

</div>

免费、开源的 Chrome 扩展，可查看 **Instagram 上谁没有回关你**、追踪 **谁取消了关注你**、找到你的粉丝，并安全地取消关注。你的数据只属于你。

<p align="center"><a href="https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip"><b>⬇ 点击此处下载扩展（ZIP）</b></a></p>

<p align="center"><img src="docs/images/panel-overview.png" alt="Instagram Followers Control Panel by Maslyon" width="380"></p>

<sub>截图使用的是虚构的演示账号（`sample_user_001` 等），没有显示任何真实的 Instagram 账号。</sub>

## 一览

- **未回关**：你关注了但没有回关你的账号，支持搜索、筛选和一键复制
- **谁取消了关注**：将每次扫描与上一次对比，列出流失的粉丝、新粉丝和消失的账号
- **其他账号**：输入用户名即可分析其他账号，单独保存其扫描记录，并在下次查看变化
- **安全取消关注**：逐个处理并带随机停顿，Instagram 一旦限制就会自动停止
- **天生注重隐私**：一切都留在你的浏览器里，没有服务器、没有跟踪、没有广告
- **7 种语言**：English、Türkçe、Deutsch、Français、Español、中文、Русский
- **开源（MIT）**：无需构建、无压缩代码，每一行都可阅读

## 2.0 版新功能

- **分析其他账号**：输入用户名或粘贴主页链接，即可查看谁没有回关该账号、它的单向粉丝以及变化
- **每个账号独立的历史记录**：各账号的扫描分别保存，下次扫描会显示新增和流失的粉丝
- **全新主屏幕**：你的账号和扫描过的其他账号及其最新数据集中显示
- **完整的列表**：超过一页的关注列表不再遗漏账号。如果列表无法完整读取，则不会保存任何内容，面板也会提示你
- **清晰的提示**：适用于不存在、私密或过大而无法扫描的账号
- **更安全**：取消关注仅适用于你自己的账号
- **导出和删除全部数据**现在涵盖所有账号

**从 1.x 更新**：在同一文件夹中替换文件并重新加载扩展，即可保留已保存的扫描记录。1.0.3 之前保存的关注列表可能不完整，因此首次对比可能会误将某些账号显示为新关注。

完整列表：[CHANGELOG](CHANGELOG.md)（英文）

## 安装（分步说明）

扩展通过文件夹安装（无需 Chrome 应用商店账号），大约只需一分钟。

### 1. 下载代码

[**点击此处下载 ZIP**](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip)。你也可以打开仓库页面，点击 **Code**，再点击 **Download ZIP**。把压缩包解压到一个你会长期保留的位置，例如“文档”文件夹。

<p align="center"><img src="docs/images/install-step1.png" alt="第 1 步：从 GitHub 下载 ZIP" width="760"></p>

### 2. 打开 Chrome 扩展页面并启用开发者模式

在地址栏输入 `chrome://extensions` 并回车。打开右上角的**开发者模式**。

<p align="center"><img src="docs/images/install-step2.png" alt="第 2 步：在 chrome://extensions 启用开发者模式" width="760"></p>

### 3. 加载扩展文件夹

点击**加载已解压的扩展程序**，选择解压后的文件夹，也就是包含 `manifest.json` 的那个。扩展卡片会出现在列表中。

<p align="center"><img src="docs/images/install-step3.png" alt="第 3 步：点击加载已解压的扩展程序" width="760"></p>

### 4. 固定扩展并在 Instagram 打开面板

打开 instagram.com 并登录。点击拼图图标，固定扩展，点击它并选择**打开面板**。首次扫描请点击**立即扫描**。

<p align="center"><img src="docs/images/install-step4.png" alt="第 4 步：固定扩展并打开面板" width="760"></p>

安装后请勿删除或移动该文件夹：Chrome 会从该位置运行扩展。其他 Chromium 内核浏览器（Edge、Brave、Opera）理应同样可用，但目前只在 Chrome 上测试过。

### 更新与卸载

更新时，[下载新的 ZIP](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip)，替换旧文件夹中的内容，然后在 `chrome://extensions` 的扩展卡片上点击刷新按钮。卸载时，点击该卡片上的**移除**。移除后，已保存的扫描记录也会一并删除。

## 功能

### 开始扫描

主屏幕显示你自己的账号和扫描过的其他账号。首次扫描请点击**立即扫描**，之后点击卡片上的**扫描**。系统会读取并对比关注列表和粉丝列表。扫描期间你的账号不会有任何变化。

<p align="center"><img src="docs/images/panel-welcome.png" alt="主屏幕，包含用户名输入框、你的账号和其他已扫描的账号" width="340"></p>

### 查看其他账号

输入用户名并点击**扫描**。该账号会添加到**其他账号**，其扫描记录单独保存。改天再次扫描即可查看新增和流失的粉丝。你可以扫描公开账号，以及你已关注的私密账号。

<p align="center"><img src="docs/images/panel-account.png" alt="其他账号的概览，包含其数据、图表和变化" width="340"></p>

### 概览

粉丝、关注和互相关注数量、时间图表，以及一目了然的重点数字。

<p align="center"><img src="docs/images/panel-overview.png" alt="概览标签页，含粉丝、关注、互相关注数量和时间图表" width="340"></p>

### 未回关

可搜索，可按已认证、私密或无头像筛选，可**隐藏**不关心的账号，可**复制**用户名，也可选择账号取消关注。**粉丝**标签页显示反向列表：关注了你但你没有关注的账号。

<p align="center"><img src="docs/images/panel-nonfollowers.png" alt="未回关账号列表，带搜索和筛选" width="340"></p>

### 安全取消关注

选择账号并点击**取消关注**。账号会逐个处理，并带有短暂的随机停顿。如果 Instagram 提示请求频率限制或安全验证，操作会自动停止并告诉你原因。

<p align="center"><img src="docs/images/panel-unfollow.png" alt="取消关注所选账号前的确认对话框" width="340"></p>

### 扫描之间的变化

查看谁取消了关注你、你的新粉丝、从关注列表中消失的账号，以及你新关注的账号。无法再找到的账号会被标记，因为它们可能已被停用、删除，或已将你拉黑。

<p align="center"><img src="docs/images/panel-changes.png" alt="变化标签页：取消关注、新粉丝、已消失、新关注" width="340"></p>

### 历史

每次扫描都会连同日期保存。图表和表格展示你的数据随时间的变化。

<p align="center"><img src="docs/images/panel-history.png" alt="历史标签页，含图表和所有扫描的表格" width="340"></p>

### 工具栏弹窗

在工具栏中快速查看摘要，并一键打开面板。

<p align="center"><img src="docs/images/popup.png" alt="工具栏弹窗，显示最新数据和“打开面板”按钮" width="260"></p>

### 速度档位与设置

选择**安全**、**均衡**（默认）或**快速**。高级时间参数可逐项调整。

<p align="center"><img src="docs/images/panel-settings.png" alt="速度设置，含安全、均衡和快速三个档位" width="340"></p>

### 7 种语言

可在面板顶部或设置页面切换语言。默认语言为英语。

<p align="center"><img src="docs/images/panel-language.png" alt="支持七种语言的语言选择器" width="340"></p>

### 设置页面

可将扫描历史导出为 JSON，在另一台电脑上导入，删除单次扫描，或删除全部数据。

<p align="center"><img src="docs/images/settings-page.png" alt="设置页面：速度、语言、历史、导出与导入、隐私" width="560"></p>

### 速度档位

| 档位 | 扫描间隔 | 取消关注间隔 | 暂停 | 单次上限 |
|---|---|---|---|---|
| 安全 | 0.6-1.2 秒 | 6-10 秒 | 每 8 次操作暂停 90 秒 | 60 |
| **均衡**（默认） | 0.4-0.9 秒 | 4-8 秒 | 每 10 次操作暂停 60 秒 | 100 |
| 快速 | 0.25-0.5 秒 | 2.5-5 秒 | 每 15 次操作暂停 45 秒 | 150 |

越快的档位，Instagram 暂时限制你账号的可能性越高。

## 隐私与安全

- 没有服务器：扩展不带任何服务器
- 所有记录都保存在你的设备上，即 Chrome 的扩展存储中
- 没有分析、跟踪或广告代码；不会上传任何内容
- 唯一的网络请求发往 `instagram.com`，并使用你已经打开的登录会话
- 不会索取、读取或保存你的密码
- 只请求 `storage`、`unlimitedStorage` 和 `https://www.instagram.com/*` 这些权限
- 没有压缩或混淆的代码，不从外部加载任何内容，无需构建

## 常见问题

<details>
<summary><b>安全吗？我的账号会被封吗？</b></summary>

扩展只通过你自己已打开的会话与 instagram.com 通信，并且会把请求间隔开。但 Instagram 仍可能限制短时间内执行大量操作的账号，所以请使用**均衡**或**安全**档位，并避免一天内取消关注数百个账号。没有任何工具能保证零风险。

</details>

<details>
<summary><b>需要我的密码吗？</b></summary>

不需要。它从不索取、读取或保存你的密码，只在你已经登录的 Instagram 标签页内工作。

</details>

<details>
<summary><b>我的数据存放在哪里？</b></summary>

只存放在你设备上浏览器的扩展存储中，不会发送到任何服务器。你可以在设置中导出或删除。

</details>

<details>
<summary><b>免费吗？开源吗？</b></summary>

是的。它免费，并以 MIT 许可证开源。

</details>

<details>
<summary><b>为什么不在 Chrome 应用商店？</b></summary>

它通过源码文件夹安装，这样你可以准确读到实际运行的代码。上架应用商店已列入路线图。

</details>

<details>
<summary><b>为什么首次扫描后“变化”是空的？</b></summary>

“变化”是把一次扫描与上一次对比，所以至少需要两次扫描。稍后再扫描一次，列表就会出现内容。

</details>

<details>
<summary><b>账号上的“无法找到”是什么意思？</b></summary>

Instagram 不再返回该主页。账号可能已被停用、删除，或已将你拉黑。Instagram 不允许区分这几种情况。

</details>

<details>
<summary><b>支持私密账号吗？</b></summary>

支持。你关注的私密账号会带有“私密”标签。若要扫描私密账号本身，你必须已关注它；否则 Instagram 会返回空列表，且不会保存任何内容。超大账号也无法扫描，因为 Instagram 只显示其列表的一小部分。

</details>

<details>
<summary><b>扫描要多久？</b></summary>

取决于你关注的账号数量和速度档位。账号较大时可能需要几分钟，因为请求是有意间隔开的。

</details>

<details>
<summary><b>能在手机上用吗？</b></summary>

不能。这是桌面版 Chrome 扩展。

</details>

<details>
<summary><b>能在 Edge、Brave 或 Firefox 上用吗？</b></summary>

Chromium 内核浏览器（Edge、Brave、Opera）理应可用，但未经测试。暂不支持 Firefox。

</details>

<details>
<summary><b>它与 Instagram 或 Meta 有关联吗？</b></summary>

没有。这是一个独立项目。

</details>

<details>
<summary><b>如何添加或修正翻译？</b></summary>

翻译位于 `lib/lang/`。复制一个现有文件，翻译文本，然后提交 pull request。详见 CONTRIBUTING.md。

</details>

## 故障排查

- **面板打不开**: 安装或更新扩展后，请刷新 Instagram 标签页（F5），然后再次点击**打开面板**。
- **取消关注没反应或中途停止**: Instagram 可能限制了当前会话。请等待一段时间，切换到**安全**档位，并减少账号数量后重试。如果仍然失败，请提交 issue：Instagram 会不时更改其网页 API。
- **扫描结果为空或明显偏少**: 这种情况下扫描不会被保存，你的历史记录不会受影响。请刷新 instagram.com，确认已登录后重新扫描。
- **大账号的数字看起来不对**: 请稍后再扫描；如果 Instagram 限制了第一次尝试，不完整的结果会被丢弃。

## 路线图设想

- 上架 Chrome 应用商店
- Firefox 版本
- 将完整历史导出为 CSV
- “永不取消关注”保护名单
- 浅色主题
- 自动化测试与 CI
- 更多语言（欢迎提交 pull request）

## 参与贡献

欢迎各种贡献：错误报告、想法、翻译和 pull request。请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 中的说明私下报告。

## 许可证

以 [MIT 许可证](LICENSE) 发布。版权所有 (c) 2026 Ibrahim Gökberk Demir (Maslyon)。只要保留版权声明和许可证文本，你就可以使用、复制、修改和分发本软件。软件按“现状”提供，不附带任何担保。

## 免责声明

本项目与 Instagram 或 Meta 无任何关联。它用于在你自己的浏览器中查看你自己的账号，以及 Instagram 本来就向你显示的粉丝列表。请尊重他人的隐私。使用风险由你自行承担，并且你必须遵守 Instagram 的条款。

---

**开发者 Maslyon** · [GitHub](https://github.com/Maslyon) · [LinkedIn](https://www.linkedin.com/in/ibrahim-g%C3%B6kberk-demir) · [Instagram](https://www.instagram.com/ibo.boi/)

如果它对你有帮助，给仓库点一个 Star 就是最好的感谢。

<sub>instagram 粉丝, instagram 谁取消了关注我, 未回关, 粉丝追踪, chrome 扩展, 开源, 隐私</sub>
