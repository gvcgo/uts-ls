import MediaDrm from '../../../android/media/MediaDrm';
import Class from '../../../java/lang/Class';
export default interface OnSessionLostStateListener {
    onSessionLostState(param0: MediaDrm, param1: number[]): void;
}
