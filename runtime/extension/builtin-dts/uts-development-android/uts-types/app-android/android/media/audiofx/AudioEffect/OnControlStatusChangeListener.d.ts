import AudioEffect from '../../../../android/media/audiofx/AudioEffect';
import Class from '../../../../java/lang/Class';
export default interface OnControlStatusChangeListener {
    onControlStatusChange(param0: AudioEffect, param1: boolean): void;
}
