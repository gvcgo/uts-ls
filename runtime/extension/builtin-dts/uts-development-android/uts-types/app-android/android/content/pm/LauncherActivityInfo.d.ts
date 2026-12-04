import CharSequence from '../../../java/lang/CharSequence';
import ComponentName from '../../../android/content/ComponentName';
import Drawable from '../../../android/graphics/drawable/Drawable';
import UserHandle from '../../../android/os/UserHandle';
import ActivityInfo from '../../../android/content/pm/ActivityInfo';
import Class from '../../../java/lang/Class';
import ApplicationInfo from '../../../android/content/pm/ApplicationInfo';
export default class LauncherActivityInfo {
    public static class: Class<LauncherActivityInfo>;
    public constructor();
    public getLoadingProgress(): number;
    public getApplicationInfo(): ApplicationInfo;
    public getComponentName(): ComponentName;
    public getUser(): UserHandle;
    public getLabel(): CharSequence;
    public getIcon(param0: number): Drawable;
    public getName(): string;
    public getActivityInfo(): ActivityInfo;
    public getFirstInstallTime(): number;
    public getBadgedIcon(param0: number): Drawable;
}
