import PresetReverb from '../../../../android/media/audiofx/PresetReverb';
import Class from '../../../../java/lang/Class';
export default interface OnParameterChangeListener {
    onParameterChange(param0: PresetReverb, param1: number, param2: number, param3: number): void;
}
