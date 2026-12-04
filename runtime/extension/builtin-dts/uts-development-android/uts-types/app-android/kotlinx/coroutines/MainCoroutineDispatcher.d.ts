import Class from '../../java/lang/Class';
import CoroutineDispatcher from '../../kotlinx/coroutines/CoroutineDispatcher';
export default class MainCoroutineDispatcher extends CoroutineDispatcher {
    public static class: Class<MainCoroutineDispatcher>;
    public constructor();
    public toString(): string;
    protected toStringInternalImpl(): string;
    public limitedParallelism(param0: number): CoroutineDispatcher;
    public getImmediate(): MainCoroutineDispatcher;
}
