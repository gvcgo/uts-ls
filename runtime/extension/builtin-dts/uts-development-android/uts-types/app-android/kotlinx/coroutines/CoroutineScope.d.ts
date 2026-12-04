import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default interface CoroutineScope {
    getCoroutineContext(): CoroutineContext;
}
