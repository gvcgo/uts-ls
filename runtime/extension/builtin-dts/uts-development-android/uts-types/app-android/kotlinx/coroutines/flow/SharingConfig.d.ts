import Flow from '../../../kotlinx/coroutines/flow/Flow';
import { BufferOverflow } from '../../../kotlinx/coroutines/channels/BufferOverflow';
import Class from '../../../java/lang/Class';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class SharingConfig<T> {
    public static class: Class<SharingConfig<any>>;
    public upstream: Flow<any>;
    public context: CoroutineContext;
    public extraBufferCapacity: number;
    public onBufferOverflow: BufferOverflow;
    public constructor(param0: Flow<any>, param1: number, param2: BufferOverflow, param3: CoroutineContext);
}
