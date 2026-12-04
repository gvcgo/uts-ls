import Task from '../../../kotlinx/coroutines/scheduling/Task';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
import TaskContext from '../../../kotlinx/coroutines/scheduling/TaskContext';
export default class TaskImpl extends Task {
    public static class: Class<TaskImpl>;
    public block: Runnable;
    public constructor(param0: Runnable, param1: number, param2: TaskContext);
    public toString(): string;
    public run(): void;
}
