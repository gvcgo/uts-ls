import LayoutParams from '../../android/view/ViewGroup/LayoutParams';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
export default interface ViewManager {
    removeView(param0: View): void;
    addView(param0: View, param1: LayoutParams): void;
    updateViewLayout(param0: View, param1: LayoutParams): void;
}
