# uni-app x语言服务

[![License](https://img.shields.io/:license-Apache%202-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0.txt)

`uni-app x语言服务`是[HBuilderX](https://www.dcloud.io/hbuilderx.html)为`uni-app x`项目提供的语言服务插件，基于[TypeScript](https://www.typescriptlang.org/)和[VSCode](https://code.visualstudio.com/)的语言服务实现。

## 注意事项
⚠️ 兼容性与故障排除指南
为确保 uni-app x语言服务 插件稳定运行并为您提供最佳的开发体验，请您留意以下几点：

1. 🔍 插件冲突提醒
  * 本插件目前可能与部分第三方提供的 uni-app x 相关功能插件存在功能冲突，这可能会影响到代码高亮、折叠等功能的正常使用。

2. 🛡️ 已知冲突与修复
  * uni-highlight 插件(uni-helper插件的扩展包)：在某些版本中可能导致 uvue 和 uts 文件的代码折叠功能异常。
  * 解决方案：如果您在使用该插件，请务必升级到 0.3.16 或更高的版本，该问题已在新版本中得到修复。
  * [uni-highlight 插件链接](https://marketplace.visualstudio.com/items?itemName=uni-helper.uni-highlight-vscode)

3. ⚙️ 最佳实践与临时处理方案
  * 为了最大程度避免冲突，我们强烈建议您执行以下操作：
  * 单一启用：只启用我们官方的 uni-app x语言服务 插件。
  * 立即排查：请禁用或卸载其他提供类似 uni-app x 或相关语法支持的第三方插件，这通常能解决大多数功能冲突和异常。

4. 📞 问题反馈与支持
  * 如果您已遵循上述建议（即只启用了本插件并排除了已知冲突），但在使用过程中仍然发现其他冲突问题或功能异常，欢迎通过以下方式与我们联系，我们将尽快协助您：
  * [官方Im讨论群](https://im.dcloud.net.cn/#/?joinGroup=682c303383abe400024d38ba)

## 怎么使用插件
* [官方文档](https://doc.dcloud.net.cn/uni-app-x/tutorial/ls-plugin.html)
