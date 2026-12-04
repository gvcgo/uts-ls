import SeekBar from '../../../android/widget/SeekBar';
import Class from '../../../java/lang/Class';
export default interface OnSeekBarChangeListener {
    onProgressChanged(param0: SeekBar, param1: number, param2: boolean): void;
    onStartTrackingTouch(param0: SeekBar): void;
    onStopTrackingTouch(param0: SeekBar): void;
}
