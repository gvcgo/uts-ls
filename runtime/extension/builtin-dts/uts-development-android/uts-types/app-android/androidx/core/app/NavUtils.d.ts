import Context from '../../../android/content/Context';
import ComponentName from '../../../android/content/ComponentName';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
export default class NavUtils {
    public static class: Class<NavUtils>;
    public static PARENT_ACTIVITY: string;
    public static navigateUpFromSameTask(param0: Activity): void;
    public static getParentActivityIntent(param0: Activity): Intent;
    public static getParentActivityName(param0: Context, param1: ComponentName): string;
    public static getParentActivityIntent(param0: Context, param1: Class<any>): Intent;
    public static getParentActivityIntent(param0: Context, param1: ComponentName): Intent;
    public static navigateUpTo(param0: Activity, param1: Intent): void;
    public static getParentActivityName(param0: Activity): string;
    public static shouldUpRecreateTask(param0: Activity, param1: Intent): boolean;
}
