import Class from '../../../java/lang/Class';
import Camera from '../../../android/hardware/Camera';
export default interface PreviewCallback {
    onPreviewFrame(param0: number[], param1: Camera): void;
}
