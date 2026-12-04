import Class from '../../../java/lang/Class';
import TaskContext from '../../../kotlinx/coroutines/scheduling/TaskContext';
import Runnable from '../../../java/lang/Runnable';
export default class Task implements Runnable {
    public static class: Class<Task>;
    public taskContext: TaskContext;
    public submissionTime: number;
    public constructor();
    public constructor(param0: number, param1: TaskContext);
    public getMode(): number;
}
