import MediaPlayer from '../../../android/media/MediaPlayer';
import MediaTimestamp from '../../../android/media/MediaTimestamp';
import Class from '../../../java/lang/Class';
export default interface OnMediaTimeDiscontinuityListener {
    onMediaTimeDiscontinuity(param0: MediaPlayer, param1: MediaTimestamp): void;
}
