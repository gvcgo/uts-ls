import Throwable from '../../java/lang/Throwable';
import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import Job from '../../kotlinx/coroutines/Job';
import ChildHandle from '../../kotlinx/coroutines/ChildHandle';
import Class from '../../java/lang/Class';
export default class NonDisposableHandle implements DisposableHandle, ChildHandle {
    public static class: Class<NonDisposableHandle>;
    public static INSTANCE: NonDisposableHandle;
    public static getParent(): Job | undefined;
    public static toString(): string;
    public static dispose(): void;
    public static childCancelled(param0: Throwable): boolean;
}
