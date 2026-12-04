import Class from '../../../java/lang/Class';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import CoroutineScope from '../../../kotlinx/coroutines/CoroutineScope';
export default class ContextScope implements CoroutineScope {
    public static class: Class<ContextScope>;
    public constructor(param0: CoroutineContext);
    public toString(): string;
    public getCoroutineContext(): CoroutineContext;
}
