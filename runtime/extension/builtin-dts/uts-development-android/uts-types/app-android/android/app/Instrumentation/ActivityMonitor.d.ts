import IntentFilter from '../../../android/content/IntentFilter';
import ActivityResult from '../../../android/app/Instrumentation/ActivityResult';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
export default class ActivityMonitor {
    public static class: Class<ActivityMonitor>;
    public constructor();
    public constructor(param0: IntentFilter, param1: ActivityResult, param2: boolean);
    public constructor(param0: string, param1: ActivityResult, param2: boolean);
    public getFilter(): IntentFilter;
    public getLastActivity(): Activity;
    public isBlocking(): boolean;
    public waitForActivity(): Activity;
    public getResult(): ActivityResult;
    public waitForActivityWithTimeout(param0: number): Activity;
    public onStartActivity(param0: Intent): ActivityResult;
    public getHits(): number;
}
