import MediaSync from '../../../android/media/MediaSync';
import Class from '../../../java/lang/Class';
export default interface OnErrorListener {
    onError(param0: MediaSync, param1: number, param2: number): void;
}
