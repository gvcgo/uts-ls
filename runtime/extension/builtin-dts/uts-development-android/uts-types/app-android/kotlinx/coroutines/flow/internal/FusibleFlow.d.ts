import Flow from '../../../../kotlinx/coroutines/flow/Flow';
import { BufferOverflow } from '../../../../kotlinx/coroutines/channels/BufferOverflow';
import DefaultImpls from '../../../../kotlinx/coroutines/flow/internal/FusibleFlow/DefaultImpls';
import Class from '../../../../java/lang/Class';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default interface FusibleFlow<T> extends Flow {
    static DefaultImpls: typeof DefaultImpls;
    fuse(param0: CoroutineContext, param1: number, param2: BufferOverflow): Flow<any>;
}
