import MediaPlayer from '../../../android/media/MediaPlayer';
import Class from '../../../java/lang/Class';
export default interface OnErrorListener {
    onError(param0: MediaPlayer, param1: number, param2: number): boolean;
}
