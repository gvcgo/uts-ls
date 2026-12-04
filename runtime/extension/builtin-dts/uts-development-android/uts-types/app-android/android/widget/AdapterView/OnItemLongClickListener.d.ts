import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import AdapterView from '../../../android/widget/AdapterView';
export default interface OnItemLongClickListener {
    onItemLongClick(param0: AdapterView<any>, param1: View, param2: number, param3: number): boolean;
}
