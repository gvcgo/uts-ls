import Class from '../../../java/lang/Class';
import Camera from '../../../android/hardware/Camera';
export default interface PictureCallback {
    onPictureTaken(param0: number[], param1: Camera): void;
}
