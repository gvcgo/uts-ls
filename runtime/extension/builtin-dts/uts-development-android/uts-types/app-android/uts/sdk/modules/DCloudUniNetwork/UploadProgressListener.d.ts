import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default interface UploadProgressListener {
    onProgress(param0: Number, param1: Number): void;
}
