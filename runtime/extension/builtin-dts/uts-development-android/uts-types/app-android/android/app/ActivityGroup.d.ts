import Bundle from '../../android/os/Bundle';
import PersistableBundle from '../../android/os/PersistableBundle';
import Class from '../../java/lang/Class';
import Activity from '../../android/app/Activity';
import LocalActivityManager from '../../android/app/LocalActivityManager';
export default class ActivityGroup extends Activity {
    public static class: Class<ActivityGroup>;
    public constructor();
    public constructor(param0: boolean);
    protected onDestroy(): void;
    protected onCreate(param0: Bundle): void;
    protected onResume(): void;
    public onCreate(param0: Bundle, param1: PersistableBundle): void;
    protected onStop(): void;
    public getLocalActivityManager(): LocalActivityManager;
    protected onPause(): void;
    public getCurrentActivity(): Activity;
    public onSaveInstanceState(param0: Bundle, param1: PersistableBundle): void;
    protected onSaveInstanceState(param0: Bundle): void;
}
