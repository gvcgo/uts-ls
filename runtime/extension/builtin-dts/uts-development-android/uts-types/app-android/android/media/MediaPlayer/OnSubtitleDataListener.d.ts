import MediaPlayer from '../../../android/media/MediaPlayer';
import Class from '../../../java/lang/Class';
import SubtitleData from '../../../android/media/SubtitleData';
export default interface OnSubtitleDataListener {
    onSubtitleData(param0: MediaPlayer, param1: SubtitleData): void;
}
