import InputQueue from '../../../android/view/InputQueue';
import Class from '../../../java/lang/Class';
export default interface Callback {
    onInputQueueCreated(param0: InputQueue): void;
    onInputQueueDestroyed(param0: InputQueue): void;
}
