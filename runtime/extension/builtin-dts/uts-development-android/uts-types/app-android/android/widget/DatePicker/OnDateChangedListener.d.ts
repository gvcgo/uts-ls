import Class from '../../../java/lang/Class';
import DatePicker from '../../../android/widget/DatePicker';
export default interface OnDateChangedListener {
    onDateChanged(param0: DatePicker, param1: number, param2: number, param3: number): void;
}
