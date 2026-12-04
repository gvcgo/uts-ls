import DrmInfo from '../../../android/media/MediaPlayer/DrmInfo';
import MediaPlayer from '../../../android/media/MediaPlayer';
import Class from '../../../java/lang/Class';
export default interface OnDrmInfoListener {
    onDrmInfo(param0: MediaPlayer, param1: DrmInfo): void;
}
