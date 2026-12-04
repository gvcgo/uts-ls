# Change Log

All notable changes to the "uni-app x语言服务" extension will be documented in this file.

## v4.87.0 - 2025/12/22
### New Features
* 新增 uts和uvue文件的图标

### Bug Fixes
\-

### Changes
\-

## v4.84.2 - 2025/11/07
### New Features
\-

### Bug Fixes
\-

### Changes
* 移动插件启动成功的消息提示
  * 现将插件启动成功的提示信息移动到状态栏显示

## v4.84.0 - 2025/10/30
### New Features
\-

### Bug Fixes
\-

### Changes
* 关闭语法校验
  * 目前语法校验还不是特别成熟, 会导致ai根据报错信息生成错误的代码, 影响开发体验
  * 语法校验功能后续会继续完善, 目前先关闭

## v4.82.0 - 2025/09/28
### New Features
* 版本号修改为同步HBuilder-alpha版本号
* 新增 支持系统API自动显示平台兼容性 [文档](https://hx.dcloud.net.cn/Tutorial/Language/jsdoc?id=uniplatform) <https://issues.dcloud.net.cn/pages/issues/detail?id=18641>

### Bug Fixes
* 修复 存在多个转到定义项时，偶发点击跳转无反应 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20793)
* 修复 关闭vue引用文件后，引用位置报错 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=19992)
* 修复 id和class的校验逻辑进行了修改, 仅校验定义的id或class未使用 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20843)
* 修复 uni-app x 项目引用UTS插件时，不支持按条件编译区分平台 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20853)
* 修复 uni-app x 条件编译置灰不支持uniVersion、VUE2、VUE3 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20864)
* 修复 uni-app x 项目引用vue文件自动导包路径不对 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=21459)
* 修复 uts文件 string类型赋值给联合类型时报红 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20846)
* 修复 uts文件 可选参数赋值给联合类型时报红 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20847)
* 修复 uts文件 UTSJSONObject类型下的属性如果为null时，string类型赋值给这个属性时报红 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20850)
* 修复 uts文件 utssdk根目录下，使用装饰符报错 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20868)
* 修复 uts文件 匿名类下的方法添加override时报错 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20873)
* 修复 uts文件 必选参数在可选参数后边时会报错 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20874)
* 修复 uts插件 iOS平台 使用String.contains时报错找不到该属性 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20875)
* 修复 uvue文件 defineMixin下定义的变量，在模板中使用报错找不到该变量 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20852)
* 修复 uvue文件 props下的数组类型与any类型数组赋值时报错 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20855)
* 修复 uvue文件 data下的变量，如果类型不一致进行赋值时，会报错 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20858)
* 修复 uvue文件 data下定义空对象，在模板中使用该对象下的任意属性时，报错 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20867)
* 修复 uvue文件 使用多层嵌套的mixins时，属性和方法误报错 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20871)
* 修复 uvue文件 computed返回值中如果包含this时，template区域无法补全提示 [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=20876)
* 修复 uvue文件 computed不支持set、get [详情](https://issues.dcloud.net.cn/pages/issues/detail?id=21128)


## v4.71.2 - 2025/07/14
### New Features
* 更新 插件检索词条

### Bug Fixes
\-

## v4.71.1 - 2025/07/10
### New Features
* 新增 支持uri链接进行打开文件的能力(供HX进行文件跳转)

### Bug Fixes
\-

## v4.71.0 - 2025/06/04
### New Features
* 版本号修改为同步HBuilder版本号
* 新增 支持uts语言, 符号进行重命名 [详情](https://hx.dcloud.net.cn/Tutorial/Language/refactor?id=renamesymbol)
* 新增 uts错误信息提示框添加错误码，点击可跳转至对应的文档 [#18231](https://issues.dcloud.net.cn/pages/issues/detail?id=18231)


### Bug Fixes
* 修复 script区域import相对路径代码提示不正确的Bug [#16816](https://issues.dcloud.net.cn/pages/issues/detail?id=16816)
* 修复 CSS变量在行内style中转到定义下划线不对的Bug [#18328](https://issues.dcloud.net.cn/pages/issues/detail?id=18328)
* 修复 CSS属性没有CSS变量代码提示的Bug [#18334](https://issues.dcloud.net.cn/pages/issues/detail?id=18334)
* 修复 CSS变量误报错的Bug [#18233](https://issues.dcloud.net.cn/pages/issues/detail?id=18233)
* 修复 script区域使用setProperty没有变量提示的Bug [#18324](https://issues.dcloud.net.cn/pages/issues/detail?id=18324)


## v1.1.9 - 2025/05/22
### New Features
\-

### Bug Fixes
* 修改图标
* 修复条件编译置灰不生效的问题
* 修改过时的官网链接地址
\-

## v1.1.8 - 2025/05/21
### New Features
\-

### Bug Fixes
* 修改描述与显示名称
\-


## v1.1.7 - 2025/05/20
### New Features
\-

### Bug Fixes
* 修改描述与显示名称
\-

## v1.1.6 - 2025/05/19
### New Features
* 插件新增图标
\-

### Bug Fixes
* 修复非uniappx项目也会创建target文件的问题
\-

## v1.1.5 - 2025/05/07
### New Features
* 新增`选择Target`功能支持
\-

### Bug Fixes
\-

## v1.1.4 - 2025/04/15
### New Features
* 新增uvue语言(包含高亮和语法服务功能)
\-

### Bug Fixes
* 修复`插件和vue官方插件冲突`的问题
\-



## v1.1.1 - 2025/04/15
### New Features
* 新增条件编译高亮支持
\-

### Bug Fixes
* 修复vue文件中，style和script区域注释不正确的问题
\-
