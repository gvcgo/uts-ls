import Adapter from '../../android/widget/Adapter';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import ViewGroup from '../../android/view/ViewGroup';
export default interface SpinnerAdapter extends Adapter {
    getDropDownView(param0: number, param1: View, param2: ViewGroup): View;
}
