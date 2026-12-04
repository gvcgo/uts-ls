import BassBoost from '../../../../android/media/audiofx/BassBoost';
import Class from '../../../../java/lang/Class';
export default interface OnParameterChangeListener {
    onParameterChange(param0: BassBoost, param1: number, param2: number, param3: number): void;
}
