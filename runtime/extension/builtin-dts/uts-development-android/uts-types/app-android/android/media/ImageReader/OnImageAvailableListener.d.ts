import ImageReader from '../../../android/media/ImageReader';
import Class from '../../../java/lang/Class';
export default interface OnImageAvailableListener {
    onImageAvailable(param0: ImageReader): void;
}
