import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import Future from '../../java/util/concurrent/Future';
import Class from '../../java/lang/Class';
export default class DisposableFutureHandle implements DisposableHandle {
    public static class: Class<DisposableFutureHandle>;
    public constructor(param0: Future<any>);
    public toString(): string;
    public dispose(): void;
}
