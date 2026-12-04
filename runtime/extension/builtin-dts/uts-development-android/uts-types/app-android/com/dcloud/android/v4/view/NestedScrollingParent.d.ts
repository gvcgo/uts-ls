import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
export default interface NestedScrollingParent {
    onNestedPreFling(param0: View, param1: number, param2: number): boolean;
    onNestedPreScroll(param0: View, param1: number, param2: number, param3: number[]): void;
    onStartNestedScroll(param0: View, param1: View, param2: number): boolean;
    onStopNestedScroll(param0: View): void;
    onNestedScroll(param0: View, param1: number, param2: number, param3: number, param4: number): void;
    getNestedScrollAxes(): number;
    onNestedScrollAccepted(param0: View, param1: View, param2: number): void;
    onNestedFling(param0: View, param1: number, param2: number, param3: boolean): boolean;
}
