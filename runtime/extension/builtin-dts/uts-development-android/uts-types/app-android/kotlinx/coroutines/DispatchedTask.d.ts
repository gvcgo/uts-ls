import Throwable from '../../java/lang/Throwable';
import Task from '../../kotlinx/coroutines/scheduling/Task';
import Class from '../../java/lang/Class';
export default class DispatchedTask<T> extends Task {
    public static class: Class<DispatchedTask<any>>;
    public resumeMode: number;
    public constructor(param0: number);
    public run(): void;
    public handleFatalException(param0: Throwable | undefined, param1: Throwable | undefined): void;
}
