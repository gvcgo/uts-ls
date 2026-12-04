import Handler from '../../../../android/os/Handler';
import Looper from '../../../../android/os/Looper';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Runnable from '../../../../java/lang/Runnable';
import ExecutorService from '../../../../java/util/concurrent/ExecutorService';
import TaskExecutor from '../../../../androidx/arch/core/executor/TaskExecutor';
export default class DefaultTaskExecutor extends TaskExecutor {
    public static class: Class<DefaultTaskExecutor>;
    public constructor();
    public executeOnDiskIO(param0: Runnable): void;
    public isMainThread(): boolean;
    public postToMainThread(param0: Runnable): void;
}
