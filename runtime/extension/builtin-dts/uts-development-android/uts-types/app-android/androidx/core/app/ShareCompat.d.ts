import IntentReader from '../../../androidx/core/app/ShareCompat/IntentReader';
import ComponentName from '../../../android/content/ComponentName';
import IntentBuilder from '../../../androidx/core/app/ShareCompat/IntentBuilder';
import Menu from '../../../android/view/Menu';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
import MenuItem from '../../../android/view/MenuItem';
export default class ShareCompat {
    public static class: Class<ShareCompat>;
    public static EXTRA_CALLING_ACTIVITY_INTEROP: string;
    public static EXTRA_CALLING_PACKAGE_INTEROP: string;
    public static EXTRA_CALLING_PACKAGE: string;
    public static EXTRA_CALLING_ACTIVITY: string;
    static IntentBuilder: typeof IntentBuilder;
    static IntentReader: typeof IntentReader;
    public static getCallingPackage(param0: Activity): string;
    public static configureMenuItem(param0: MenuItem, param1: IntentBuilder): void;
    public static getCallingPackage(param0: Intent): string;
    public static getCallingActivity(param0: Intent): ComponentName;
    public static getCallingActivity(param0: Activity): ComponentName;
    public static configureMenuItem(param0: Menu, param1: number, param2: IntentBuilder): void;
}
