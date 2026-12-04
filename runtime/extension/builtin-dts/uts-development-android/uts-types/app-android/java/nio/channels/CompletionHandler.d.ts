import Throwable from '../../../java/lang/Throwable';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface CompletionHandler<V, A> {
    completed(param0: Object, param1: Object): void;
    failed(param0: Throwable, param1: Object): void;
}
