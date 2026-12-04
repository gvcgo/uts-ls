import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default interface AudioCallback {
    onResume(): void;
    onError(param0: Object): void;
    onStop(): void;
    onStart(): void;
    onPause(): void;
    onRecord(param0: Number, param1: Number): void;
}
