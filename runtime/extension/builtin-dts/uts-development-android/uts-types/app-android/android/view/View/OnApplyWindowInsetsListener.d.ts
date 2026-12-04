import WindowInsets from '../../../android/view/WindowInsets';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface OnApplyWindowInsetsListener {
    onApplyWindowInsets(param0: View, param1: WindowInsets): WindowInsets;
}
