import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import AdapterView from '../../../android/widget/AdapterView';
export default interface OnItemSelectedListener {
    onItemSelected(param0: AdapterView<any>, param1: View, param2: number, param3: number): void;
    onNothingSelected(param0: AdapterView<any>): void;
}
