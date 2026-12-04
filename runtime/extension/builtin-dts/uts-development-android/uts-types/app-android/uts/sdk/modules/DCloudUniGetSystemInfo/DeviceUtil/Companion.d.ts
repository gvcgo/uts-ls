import Context from '../../../../../android/content/Context';
import DefaultConstructorMarker from '../../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../../../../java/lang/Class';
import Number from '../../../../../java/lang/Number';
import Activity from '../../../../../android/app/Activity';
export default class Companion {
    public static class: Class<Companion>;
    public constructor(param0: DefaultConstructorMarker);
    public getScaledDensity(param0: Activity): Number;
    public getOrientation(param0: Activity): string;
    public getRomVersion(): string;
    public deleteSpaceAndToUpperCase(param0: string): string;
    public getScreenWidth(): Number;
    public getAppVersionCode(): Number;
    public getStatusBarHeight(): Number;
    public getRomName(): string;
    public getOsLanguageNormal(param0: Context): string;
    public isTablet(param0: Activity): boolean;
    public getSystemUIModeType(param0: Activity): string;
    public getScreenHeight(): Number;
}
