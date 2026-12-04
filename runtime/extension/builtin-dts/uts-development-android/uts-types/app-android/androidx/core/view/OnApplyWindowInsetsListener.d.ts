import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import WindowInsetsCompat from '../../../androidx/core/view/WindowInsetsCompat';
export default interface OnApplyWindowInsetsListener {
    onApplyWindowInsets(param0: View, param1: WindowInsetsCompat): WindowInsetsCompat;
}
