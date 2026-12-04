import IWXUserTrackAdapter from '../../../../com/taobao/weex/adapter/IWXUserTrackAdapter';
import IWXSoLoaderAdapter from '../../../../com/taobao/weex/adapter/IWXSoLoaderAdapter';
import File from '../../../../java/io/File';
import IWXStatisticsListener from '../../../../com/taobao/weex/IWXStatisticsListener';
import Application from '../../../../android/app/Application';
import Class from '../../../../java/lang/Class';
import Build from '../../../../android/os/Build';
export default class WXSoInstallMgrSdk {
    public static class: Class<WXSoInstallMgrSdk>;
    public static mContext: Application;
    public static LOGTAG: string;
    public constructor();
    public static removeSoIfExit(param0: string, param1: number): void;
    public static unZipSelectedFiles(param0: string, param1: number, param2: IWXUserTrackAdapter): boolean;
    public static initSo(param0: string, param1: number, param2: IWXUserTrackAdapter): boolean;
    public static copyJssRuntimeSo(): void;
    public static init(param0: Application, param1: IWXSoLoaderAdapter, param2: IWXStatisticsListener): void;
    public static isCPUSupport(): boolean;
    public static copyStartUpSo(): void;
    public static isX86(): boolean;
    public static _targetSoFile(param0: string, param1: number): string;
    public static checkSoIsValid(param0: string, param1: number): boolean;
    public static _loadUnzipSo(param0: string, param1: number, param2: IWXUserTrackAdapter): boolean;
    public static isExist(param0: string, param1: number): boolean;
}
