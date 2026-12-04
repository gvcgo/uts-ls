import ComponentName from '../../android/content/ComponentName';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import TaskDescription from '../../android/app/ActivityManager/TaskDescription';
export default class TaskInfo {
    public static class: Class<TaskInfo>;
    public origActivity: ComponentName;
    public taskId: number;
    public taskDescription: TaskDescription;
    public topActivity: ComponentName;
    public numActivities: number;
    public baseActivity: ComponentName;
    public baseIntent: Intent;
    public isRunning: boolean;
    public constructor();
    public toString(): string;
}
