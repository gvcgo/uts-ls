import Context from '../../../android/content/Context';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
export default class AppLaunchChecker {
    public static class: Class<AppLaunchChecker>;
    public constructor();
    public static onActivityCreate(param0: Activity): void;
    public static hasStartedFromLauncher(param0: Context): boolean;
}
