import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import NestedScrollingParent from '../../../androidx/core/view/NestedScrollingParent';
export default interface NestedScrollingParent2 extends NestedScrollingParent {
    onStartNestedScroll(param0: View, param1: View, param2: number, param3: number): boolean;
    onNestedScroll(param0: View, param1: number, param2: number, param3: number, param4: number, param5: number): void;
    onNestedScrollAccepted(param0: View, param1: View, param2: number, param3: number): void;
    onNestedPreScroll(param0: View, param1: number, param2: number, param3: number[], param4: number): void;
    onStopNestedScroll(param0: View, param1: number): void;
}
