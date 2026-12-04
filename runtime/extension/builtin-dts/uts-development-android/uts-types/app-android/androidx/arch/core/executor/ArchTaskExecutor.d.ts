import Executor from '../../../../java/util/concurrent/Executor';
import Class from '../../../../java/lang/Class';
import Runnable from '../../../../java/lang/Runnable';
import TaskExecutor from '../../../../androidx/arch/core/executor/TaskExecutor';
export default class ArchTaskExecutor extends TaskExecutor {
    public static class: Class<ArchTaskExecutor>;
    public isMainThread(): boolean;
    public postToMainThread(param0: Runnable): void;
    public executeOnDiskIO(param0: Runnable): void;
    public setDelegate(param0: TaskExecutor): void;
    public static getIOThreadExecutor(): Executor;
    public static getInstance(): ArchTaskExecutor;
    public static getMainThreadExecutor(): Executor;
}
