import Context from '../../../android/content/Context';
import Bundle from '../../../android/os/Bundle';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import RecentTaskInfo from '../../../android/app/ActivityManager/RecentTaskInfo';
export default class AppTask {
    public static class: Class<AppTask>;
    public constructor();
    public finishAndRemoveTask(): void;
    public moveToFront(): void;
    public getTaskInfo(): RecentTaskInfo;
    public setExcludeFromRecents(param0: boolean): void;
    public startActivity(param0: Context, param1: Intent, param2: Bundle): void;
}
