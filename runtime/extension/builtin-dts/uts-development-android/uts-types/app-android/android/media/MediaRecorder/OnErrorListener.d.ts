import Class from '../../../java/lang/Class';
import MediaRecorder from '../../../android/media/MediaRecorder';
export default interface OnErrorListener {
    onError(param0: MediaRecorder, param1: number, param2: number): void;
}
