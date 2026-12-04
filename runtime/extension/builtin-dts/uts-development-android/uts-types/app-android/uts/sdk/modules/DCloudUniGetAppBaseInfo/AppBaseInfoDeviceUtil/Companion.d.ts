import Context from '../../../../../android/content/Context';
import DefaultConstructorMarker from '../../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../../../../java/lang/Class';
import Activity from '../../../../../android/app/Activity';
export default class Companion {
    public static class: Class<Companion>;
    public constructor(param0: DefaultConstructorMarker);
    public getAppID(): string;
    public getPackageName(param0: Context): string;
    public getHostVersion(param0: Context): string;
    public getAppVersionName(): string;
    public getHostCode(param0: Context): string;
    public isSystemNightMode(param0: Activity): boolean;
    public getAppInnerVersion(): string;
    public getAppVersionCode(): string;
    public getOsLanguage(param0: Context): string;
    public getOsLanguageNormal(param0: Context): string;
    public getAppName(param0: Context): string;
}
