import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import { Task } from '../../../../net/lingala/zip4j/progress/ProgressMonitor/Task';
import ExecutorService from '../../../../java/util/concurrent/ExecutorService';
export default class AsyncZipTask<T> {
    public static class: Class<AsyncZipTask<any>>;
    static AsyncTaskParameters: typeof AsyncTaskParameters;
    public constructor(param0: AsyncTaskParameters);
    protected executeTask(param0: Object, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: Object): number;
    protected verifyIfTaskIsCancelled(): void;
    public execute(param0: Object): void;
    protected getTask(): Task;
}
