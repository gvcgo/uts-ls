import TimePicker from '../../../android/widget/TimePicker';
import Class from '../../../java/lang/Class';
export default interface OnTimeChangedListener {
    onTimeChanged(param0: TimePicker, param1: number, param2: number): void;
}
