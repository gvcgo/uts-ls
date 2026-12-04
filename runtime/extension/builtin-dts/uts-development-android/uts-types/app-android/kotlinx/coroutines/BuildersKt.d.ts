import Continuation from '../../kotlin/coroutines/Continuation';
import Deferred from '../../kotlinx/coroutines/Deferred';
import Job from '../../kotlinx/coroutines/Job';
import { CoroutineStart } from '../../kotlinx/coroutines/CoroutineStart';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
import CoroutineDispatcher from '../../kotlinx/coroutines/CoroutineDispatcher';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import CoroutineScope from '../../kotlinx/coroutines/CoroutineScope';
export default class BuildersKt {
    public static class: Class<BuildersKt>;
    public static async<T>(param0: CoroutineScope, param1: CoroutineContext, param2: CoroutineStart, param3: Function2<any>): Deferred<any>;
    public static withContext<T>(param0: CoroutineContext, param1: Function2<any>, param2: Continuation<any>): Object | undefined;
    public static invoke<T>(param0: CoroutineDispatcher, param1: Function2<any>, param2: Continuation<any>): Object | undefined;
    public static launch(param0: CoroutineScope, param1: CoroutineContext, param2: CoroutineStart, param3: Function2<any>): Job;
    public static runBlocking<T>(param0: CoroutineContext, param1: Function2<any>): Object;
}
