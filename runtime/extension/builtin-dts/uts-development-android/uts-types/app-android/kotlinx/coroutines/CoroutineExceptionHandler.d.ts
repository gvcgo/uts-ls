import Throwable from '../../java/lang/Throwable';
import Element from '../../kotlin/coroutines/CoroutineContext/Element';
import DefaultImpls from '../../kotlinx/coroutines/CoroutineExceptionHandler/DefaultImpls';
import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import Key from '../../kotlinx/coroutines/CoroutineExceptionHandler/Key';
export default interface CoroutineExceptionHandler extends Element {
    static Key: Key;
    static DefaultImpls: typeof DefaultImpls;
    static Key: typeof Key;
    handleException(param0: CoroutineContext, param1: Throwable): void;
}
