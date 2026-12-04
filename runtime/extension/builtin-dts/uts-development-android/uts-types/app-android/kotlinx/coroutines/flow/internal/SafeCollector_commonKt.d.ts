import Flow from '../../../../kotlinx/coroutines/flow/Flow';
import SafeCollector from '../../../../kotlinx/coroutines/flow/internal/SafeCollector';
import Job from '../../../../kotlinx/coroutines/Job';
import Class from '../../../../java/lang/Class';
import Function2 from '../../../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class SafeCollector_commonKt {
    public static class: Class<SafeCollector_commonKt>;
    public static transitiveCoroutineParent(param0: Job | undefined, param1: Job | undefined): Job | undefined;
    public static unsafeFlow<T>(param0: Function2<any>): Flow<any>;
    public static checkContext(param0: SafeCollector<any>, param1: CoroutineContext): void;
}
