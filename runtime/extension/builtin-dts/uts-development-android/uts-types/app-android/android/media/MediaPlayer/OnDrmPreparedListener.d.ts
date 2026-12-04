import MediaPlayer from '../../../android/media/MediaPlayer';
import Class from '../../../java/lang/Class';
export default interface OnDrmPreparedListener {
    onDrmPrepared(param0: MediaPlayer, param1: number): void;
}
