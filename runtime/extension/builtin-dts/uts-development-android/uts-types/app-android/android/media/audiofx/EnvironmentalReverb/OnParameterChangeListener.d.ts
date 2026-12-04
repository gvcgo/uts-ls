import EnvironmentalReverb from '../../../../android/media/audiofx/EnvironmentalReverb';
import Class from '../../../../java/lang/Class';
export default interface OnParameterChangeListener {
    onParameterChange(param0: EnvironmentalReverb, param1: number, param2: number, param3: number): void;
}
