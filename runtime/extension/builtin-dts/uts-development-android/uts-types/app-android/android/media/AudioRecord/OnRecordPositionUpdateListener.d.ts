import AudioRecord from '../../../android/media/AudioRecord';
import Class from '../../../java/lang/Class';
export default interface OnRecordPositionUpdateListener {
    onMarkerReached(param0: AudioRecord): void;
    onPeriodicNotification(param0: AudioRecord): void;
}
