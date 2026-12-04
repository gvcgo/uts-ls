import MediaPlayer from '../../../android/media/MediaPlayer';
import TimedMetaData from '../../../android/media/TimedMetaData';
import Class from '../../../java/lang/Class';
export default interface OnTimedMetaDataAvailableListener {
    onTimedMetaDataAvailable(param0: MediaPlayer, param1: TimedMetaData): void;
}
