import DisposableHandle from '../../../kotlinx/coroutines/DisposableHandle';
import Continuation from '../../../kotlin/coroutines/Continuation';
import Delay from '../../../kotlinx/coroutines/Delay';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class DefaultImpls {
    public static class: Class<DefaultImpls>;
    public static invokeOnTimeout(param0: Delay, param1: number, param2: Runnable, param3: CoroutineContext): DisposableHandle;
    public static delay(param0: Delay, param1: number, param2: Continuation<any>): Object | undefined;
}
