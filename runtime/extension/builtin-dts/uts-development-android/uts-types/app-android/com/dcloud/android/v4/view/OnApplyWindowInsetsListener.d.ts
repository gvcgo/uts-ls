import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import WindowInsetsCompat from '../../../../../com/dcloud/android/v4/view/WindowInsetsCompat';
export default interface OnApplyWindowInsetsListener {
    onApplyWindowInsets(param0: View, param1: WindowInsetsCompat): WindowInsetsCompat;
}
