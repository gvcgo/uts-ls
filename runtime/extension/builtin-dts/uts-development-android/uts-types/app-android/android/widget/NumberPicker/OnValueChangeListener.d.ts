import Class from '../../../java/lang/Class';
import NumberPicker from '../../../android/widget/NumberPicker';
export default interface OnValueChangeListener {
    onValueChange(param0: NumberPicker, param1: number, param2: number): void;
}
