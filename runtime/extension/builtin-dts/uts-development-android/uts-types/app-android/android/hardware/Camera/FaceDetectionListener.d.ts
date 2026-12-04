import Face from '../../../android/hardware/Camera/Face';
import Class from '../../../java/lang/Class';
import Camera from '../../../android/hardware/Camera';
export default interface FaceDetectionListener {
    onFaceDetection(param0: Face[], param1: Camera): void;
}
