import Class from '../../../java/lang/Class';
import TaskContext from '../../../kotlinx/coroutines/scheduling/TaskContext';
export default class TaskContextImpl implements TaskContext {
    public static class: Class<TaskContextImpl>;
    public constructor(param0: number);
    public getTaskMode(): number;
    public afterTask(): void;
}
