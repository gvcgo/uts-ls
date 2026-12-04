import Bundle from '../../android/os/Bundle';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import Activity from '../../android/app/Activity';
import Window from '../../android/view/Window';
export default class LocalActivityManager {
    public static class: Class<LocalActivityManager>;
    public constructor(param0: Activity, param1: boolean);
    public dispatchPause(param0: boolean): void;
    public getCurrentId(): string;
    public dispatchCreate(param0: Bundle): void;
    public saveInstanceState(): Bundle;
    public getActivity(param0: string): Activity;
    public dispatchStop(): void;
    public dispatchResume(): void;
    public destroyActivity(param0: string, param1: boolean): Window;
    public removeAllActivities(): void;
    public startActivity(param0: string, param1: Intent): Window;
    public getCurrentActivity(): Activity;
    public dispatchDestroy(param0: boolean): void;
}
