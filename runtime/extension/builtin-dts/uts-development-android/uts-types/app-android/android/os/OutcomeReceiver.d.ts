import Throwable from '../../java/lang/Throwable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface OutcomeReceiver<R, E> {
    onError(param0: Throwable): void;
    onResult(param0: Object): void;
}
