import Rect from '../../android/graphics/Rect';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import ViewGroup from '../../android/view/ViewGroup';
export default class FocusFinder {
    public static class: Class<FocusFinder>;
    public findNextFocus(param0: ViewGroup, param1: View, param2: number): View;
    public findNearestTouchable(param0: ViewGroup, param1: number, param2: number, param3: number, param4: number[]): View;
    public findNextFocusFromRect(param0: ViewGroup, param1: Rect, param2: number): View;
    public findNextKeyboardNavigationCluster(param0: View, param1: View, param2: number): View;
    public static getInstance(): FocusFinder;
}
