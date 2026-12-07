import * as _ohos_window from '@ohos.window';
import _ohos_window__default from '@ohos.window';
import Want from '@ohos.app.ability.Want';
import AbilityConstant from '@ohos.app.ability.AbilityConstant';
import common from '@ohos.app.ability.common';

/**
 * devicePX2px
 * @description 物理像素转换为页面的px像素
 * @param {number} px
 * @return {number}
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.31",
 *      "uniVer": "4.31",
 *      "unixVer": "4.61",
 *      "unixUtsPlugin": "4.61"
 *    }
 *   }
 * }
 */
declare function devicePX2px(px: number): number;

/**
 * 用户允许了全部权限请求，会通过 success回调通知调用者，并且此时allRight参数为 true
 * 用户拒绝了全部权限请求，会通过 fail 回调通知调用者，doNotAskAgain 参数标识了用户拒绝时是否选择了不再询问
 * 用户允许了部分请求，拒绝了部分权限请求,此时既会调用success也会调用fail。由其中的 string数组参数 标识具体被拒绝/允许的权限
 */
/**
 * requestSystemPermission
 * @description 请求系统权限
 * @param {OnWindowStageCreate} callback
 * @return {void}
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.31",
 *      "uniVer": "4.31",
 *      "unixVer": "4.61",
 *      "unixUtsPlugin": "4.61"
 *    }
 *   }
 * }
 */
declare function requestSystemPermission(permissions: string[], success?: (allRight: boolean, grantedList: string[]) => void, fail?: (doNotAskAgain: boolean, grantedList: string[]) => void): void;

/**
 * exit
 * @description 退出应用
 * @return {void}
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.31",
 *      "uniVer": "4.31",
 *      "unixVer": "x"
 *    }
 *   }
 * }
 */
declare function exit(): void;

type OnCreate = (want: Want, launchParam: AbilityConstant.LaunchParam) => void;
type OnNewWant = (want: Want, launchParam: AbilityConstant.LaunchParam) => void;
type OnShare = (wantParam: Record<string, any>) => void;
type OnWindowStageCreate = (windowStage: _ohos_window__default.WindowStage) => void;
/**
 * onAppAbilityCreate
 * @description 监听应用EntryAbility生命周期onCreate
 * @param {OnCreate} callback
 * @return {void}
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.31",
 *      "uniVer": "4.31",
 *      "unixVer": "4.61",
 *      "unixUtsPlugin": "4.61"
 *    }
 *   }
 * }
 */
declare function onAppAbilityCreate(callback: OnCreate): void;
/**
 * onAppAbilityNewWant
 * @description 监听应用EntryAbility生命周期onNewWant
 * @param {OnNewWant} callback
 * @return {void}
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.31",
 *      "uniVer": "4.31",
 *      "unixVer": "4.61",
 *      "unixUtsPlugin": "4.61"
 *    }
 *   }
 * }
 */
declare function onAppAbilityNewWant(callback: OnNewWant): void;
/**
 * onAppAbilityShare
 * @description 监听应用EntryAbility生命周期onShare
 * @param {OnShare} callback
 * @return {void}
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.31",
 *      "uniVer": "4.31",
 *      "unixVer": "4.61",
 *      "unixUtsPlugin": "4.61"
 *    }
 *   }
 * }
 */
declare function onAppAbilityShare(callback: OnShare): void;
/**
 * onAppAbilityWindowStageCreate
 * @description 监听应用EntryAbility生命周期onWindowStageCreate
 * @param {OnWindowStageCreate} callback
 * @return {void}
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.31",
 *      "uniVer": "4.31",
 *      "unixVer": "4.61",
 *      "unixUtsPlugin": "4.61"
 *    }
 *   }
 * }
 */
declare function onAppAbilityWindowStageCreate(callback: OnWindowStageCreate): void;

/**
 * getUIAbilityContext
 * @description 获取应用的UIAbilityContext
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.31",
 *      "uniVer": "4.31",
 *      "unixVer": "4.61",
 *      "unixUtsPlugin": "4.61"
 *    }
 *   }
 * }
 */
declare function getUIAbilityContext(): common.UIAbilityContext;

/**
 * getCurrentWindow
 * @description 获取当前原生窗口对象
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.31",
 *      "uniVer": "4.31",
 *      "unixVer": "4.61",
 *      "unixUtsPlugin": "4.61"
 *    }
 *   }
 * }
 */
declare function getCurrentWindow(): _ohos_window.default.Window;

/**
 * convert2AbsFullPath
 * @description 将文件的项目相对地址转换为 运行期对应的绝对地址
 * @param {string} filePath
 * @return {string}
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.61",
 *      "uniVer": "4.61",
 *      "unixVer": "4.61",
 *      "unixUtsPlugin": "4.61"
 *    }
 *   }
 * }
 */
declare function convert2AbsFullPath(filePath: string): string;

/**
 * getResourcePath
 * @description 获取资源文件的原生路径。
 * @param {string} filePath
 * @return {string}
 * @uniPlatform
 * {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0",
 *      "uniUtsPlugin": "4.61",
 *      "uniVer": "4.61",
 *      "unixVer": "4.61",
 *      "unixUtsPlugin": "4.61"
 *    }
 *   }
 * }
 */
declare function getResourcePath(filePath: string): string;

type AppTheme = 'dark' | 'light' | 'auto';
type AppThemeWithoutAuto = 'dark' | 'light';
/**
 * 设置应用主题
 * @internal
 *
 * @param {AppTheme} appTheme 应用主题
 * @uniPlatform {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0.0 (12)",
 *      "uniUtsPlugin": "4.71",
 *      "uniVer": "x",
 *      "unixVer": "4.71",
 *      "unixUtsPlugin": "4.71"
 *    }
 *   }
 * }
 */
declare function setAppTheme(appTheme: AppTheme): void;
/**
 * 获取应用主题
 *
 * @return {AppTheme} 应用主题
 * @uniPlatform {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0.0 (12)",
 *      "uniUtsPlugin": "4.71",
 *      "uniVer": "x",
 *      "unixVer": "4.71",
 *      "unixUtsPlugin": "4.71"
 *    }
 *   }
 * }
 */
declare function getAppTheme(): AppTheme;
interface OnAppThemeChangeCallbackResult {
    /**
     * 主题名称
     */
    appTheme: AppThemeWithoutAuto;
}
type OnAppThemeChangeCallback = (res: OnAppThemeChangeCallbackResult) => void;
/**
 * 监听应用主题变化
 * @internal
 *
 * @param {OnAppThemeChangeCallback} callback 应用主题
 * @returns {number} 监听ID
 * @uniPlatform {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0.0 (12)",
 *      "uniUtsPlugin": "4.71",
 *      "uniVer": "x",
 *      "unixVer": "4.71",
 *      "unixUtsPlugin": "4.71"
 *    }
 *   }
 * }
 */
declare function onAppThemeChange(callback: OnAppThemeChangeCallback): number;
/**
 * 取消监听应用主题变化
 * @internal
 *
 * @param {number} id 应用主题
 * @uniPlatform {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0.0 (12)",
 *      "uniUtsPlugin": "4.71",
 *      "uniVer": "x",
 *      "unixVer": "4.71",
 *      "unixUtsPlugin": "4.71"
 *    }
 *   }
 * }
 */
declare function offAppThemeChange(id: number): void;

type OsTheme = 'dark' | 'light';

/**
 * 获取系统主题
 *
 * @return {OsTheme} 系统主题
 * @uniPlatform {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0.0 (12)",
 *      "uniUtsPlugin": "4.71",
 *      "uniVer": "x",
 *      "unixVer": "4.71",
 *      "unixUtsPlugin": "4.71"
 *    }
 *   }
 * }
 */
declare function getOsTheme(): OsTheme;
interface OnOsThemeChangeCallbackResult {
    /**
     * 主题名称
     */
    osTheme: OsTheme;
}
type OnOsThemeChangeCallback = (res: OnOsThemeChangeCallbackResult) => void;
/**
 * 坚听系统主题变化
 * @internal
 *
 * @param {OnOsThemeChangeCallback} callback 系统主题变化回调
 * @returns {number} 监听ID
 * @uniPlatform {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0.0 (12)",
 *      "uniUtsPlugin": "4.71",
 *      "uniVer": "x",
 *      "unixVer": "4.71",
 *      "unixUtsPlugin": "4.71"
 *    }
 *   }
 * }
 */
declare function onOsThemeChange(callback: OnOsThemeChangeCallback): number;
/**
 * 取消监听系统主题变化
 * @internal
 *
 * @param {number} id 监听ID
 * @uniPlatform {
 *   "app": {
 *     "android": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *     "ios": {
 *       "osVer": "x",
 *       "uniVer": "x",
 *       "unixVer": "x"
 *     },
 *    "harmony": {
 *      "osVer": "5.0.0 (12)",
 *      "uniUtsPlugin": "4.71",
 *      "uniVer": "x",
 *      "unixVer": "4.71",
 *      "unixUtsPlugin": "4.71"
 *    }
 *   }
 * }
 */
declare function offOsThemeChange(id: number): void;

type HostTHeme = 'dark' | 'light';
interface OnHostThemeChangeCallbackResult {
    /**
     * 主题名称
     */
    hostTheme: HostTHeme;
}
type OnHostThemeChangeCallback = (res: OnHostThemeChangeCallbackResult) => void;
/**
 * 监听主机主题变化
 *
 * @param {OnHostThemeChangeCallback} callback 主机主题变化回调
 * @returns {number} 监听ID
 * @internal
 */
declare function onHostThemeChange(callback: OnHostThemeChangeCallback): number;
/**
 * 取消监听主机主题变化
 *
 * @param {number} id 监听ID
 * @internal
 */
declare function offHostThemeChange(id: number): void;

/**
 * colorWithString
 * @description 将颜色字符串转换为鸿蒙平台对应的颜色值
 * @param {string} colorString
 * @return {string}
 * @uniPlatform
 * {
 *   "app":{
 *     "android":{
 *       "osVer":"x",
 *       "uniVer":"x",
 *       "unixVer":"x"
 *     },
 *     "ios":{
 *       "osVer":"x",
 *       "uniVer":"x",
 *       "unixVer":"x"
 *     },
 *    "harmony":{
 *      "osVer":"3.0",
 *      "uniVer":"5.21",
 *      "uniUtsPlugin":"5.21",
 *      "unixVer":"5.21",
 *      "unixUtsPlugin":"5.21",
 *      "unixVaporVer":"5.21",
 *      "unixVaporUtsPlugin":"5.21"
 *    }
 *   }
 * }
 */
declare function colorWithString(colorString: string): string;

export { type AppTheme, type OnAppThemeChangeCallbackResult, appLifeCycle, appThemeChangeEmitter, colorWithString, convert2AbsFullPath, devicePX2px, exit, getAppId, getAppName, getAppTheme, getAppVersion, getCurrentWindow, getExtensionFromMimeType, getMimeTypeFromExtension, getOsTheme, getResourcePath, getUIAbilityContext, getUniCompilerVersion, getUniRuntimeVersion, getUserAgent, getWindowStage, isUniAppX, isUniMp, offAppThemeChange, offHostThemeChange, offOsThemeChange, onAppAbilityCreate, onAppAbilityNewWant, onAppAbilityShare, onAppAbilityWindowStageCreate, onAppThemeChange, onHostThemeChange, onOsThemeChange, requestSystemPermission, setAppTheme };
