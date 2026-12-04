import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import ExpandableListView from '../../../android/widget/ExpandableListView';
export default interface OnChildClickListener {
    onChildClick(param0: ExpandableListView, param1: View, param2: number, param3: number, param4: number): boolean;
}
