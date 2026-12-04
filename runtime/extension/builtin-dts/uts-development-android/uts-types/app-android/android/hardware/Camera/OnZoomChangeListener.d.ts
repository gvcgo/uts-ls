import Class from '../../../java/lang/Class';
import Camera from '../../../android/hardware/Camera';
export default interface OnZoomChangeListener {
    onZoomChange(param0: number, param1: boolean, param2: Camera): void;
}
