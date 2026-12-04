import MediaPlayer from '../../../android/media/MediaPlayer';
import Class from '../../../java/lang/Class';
import TimedText from '../../../android/media/TimedText';
export default interface OnTimedTextListener {
    onTimedText(param0: MediaPlayer, param1: TimedText): void;
}
