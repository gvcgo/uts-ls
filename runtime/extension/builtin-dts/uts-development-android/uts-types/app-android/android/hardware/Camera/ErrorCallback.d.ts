import Class from '../../../java/lang/Class';
import Camera from '../../../android/hardware/Camera';
export default interface ErrorCallback {
    onError(param0: number, param1: Camera): void;
}
