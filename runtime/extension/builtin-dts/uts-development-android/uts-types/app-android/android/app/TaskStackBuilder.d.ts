import Context from '../../android/content/Context';
import Bundle from '../../android/os/Bundle';
import ComponentName from '../../android/content/ComponentName';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import PendingIntent from '../../android/app/PendingIntent';
import Activity from '../../android/app/Activity';
export default class TaskStackBuilder {
    public static class: Class<TaskStackBuilder>;
    public getPendingIntent(param0: number, param1: number): PendingIntent;
    public getIntentCount(): number;
    public addParentStack(param0: Activity): TaskStackBuilder;
    public addParentStack(param0: ComponentName): TaskStackBuilder;
    public startActivities(param0: Bundle): void;
    public getIntents(): Intent[];
    public addNextIntent(param0: Intent): TaskStackBuilder;
    public addNextIntentWithParentStack(param0: Intent): TaskStackBuilder;
    public getPendingIntent(param0: number, param1: number, param2: Bundle): PendingIntent;
    public startActivities(): void;
    public addParentStack(param0: Class<any>): TaskStackBuilder;
    public editIntentAt(param0: number): Intent;
    public static create(param0: Context): TaskStackBuilder;
}
