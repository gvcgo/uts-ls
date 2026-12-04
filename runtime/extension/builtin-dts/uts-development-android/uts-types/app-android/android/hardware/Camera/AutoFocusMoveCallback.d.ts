import Class from '../../../java/lang/Class';
import Camera from '../../../android/hardware/Camera';
export default interface AutoFocusMoveCallback {
    onAutoFocusMoving(param0: boolean, param1: Camera): void;
}
