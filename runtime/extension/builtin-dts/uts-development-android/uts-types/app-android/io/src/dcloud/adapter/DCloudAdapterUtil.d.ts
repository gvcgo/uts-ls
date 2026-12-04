import Context from '../../../../android/content/Context';
import SharedPreferences from '../../../../android/content/SharedPreferences';
import Class from '../../../../java/lang/Class';
import Activity from '../../../../android/app/Activity';
export default class DCloudAdapterUtil implements io.dcloud.common.DHInterface.IReflectAble {
    public static class: Class<DCloudAdapterUtil>;
    public constructor();
    public static getImageOnLoadingId(param0: Context): number;
    public static getIActivityHandler(param0: Activity): io.dcloud.common.DHInterface.IActivityHandler;
    public static getIOnCreateSplashView(param0: Activity): io.dcloud.common.DHInterface.IOnCreateSplashView;
    public static getSharedPreferences(param0: Context, param1: string, param2: number): SharedPreferences;
    public static Plugin2Host_closeAppStreamSplash(param0: string): void;
    public static getPageName(): string;
    public static isPlugin(): boolean;
    public static getDownloadServiceClass(): Class<any>;
    public static getDcloudDownloadService(): string;
    public static Plugin2Host_finishActivity(param0: string): void;
    public static getRuntimeJsPath(): string;
    public static isAutoCreateShortCut(param0: Context): boolean;
}
