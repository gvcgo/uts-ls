import Equalizer from '../../../../android/media/audiofx/Equalizer';
import Class from '../../../../java/lang/Class';
export default interface OnParameterChangeListener {
    onParameterChange(param0: Equalizer, param1: number, param2: number, param3: number, param4: number): void;
}
