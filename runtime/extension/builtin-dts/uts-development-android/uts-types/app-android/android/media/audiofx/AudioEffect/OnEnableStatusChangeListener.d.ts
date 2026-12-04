import AudioEffect from '../../../../android/media/audiofx/AudioEffect';
import Class from '../../../../java/lang/Class';
export default interface OnEnableStatusChangeListener {
    onEnableStatusChange(param0: AudioEffect, param1: boolean): void;
}
