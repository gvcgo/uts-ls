import Class from '../../../../java/lang/Class';
import Runnable from '../../../../java/lang/Runnable';
export default class TaskExecutor {
    public static class: Class<TaskExecutor>;
    public constructor();
    public executeOnDiskIO(param0: Runnable): void;
    public isMainThread(): boolean;
    public executeOnMainThread(param0: Runnable): void;
    public postToMainThread(param0: Runnable): void;
}
