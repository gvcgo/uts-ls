import NestedScrollingChild from '../../../androidx/core/view/NestedScrollingChild';
import Class from '../../../java/lang/Class';
export default interface NestedScrollingChild2 extends NestedScrollingChild {
    stopNestedScroll(param0: number): void;
    hasNestedScrollingParent(param0: number): boolean;
    startNestedScroll(param0: number, param1: number): boolean;
    dispatchNestedScroll(param0: number, param1: number, param2: number, param3: number, param4: number[], param5: number): boolean;
    dispatchNestedPreScroll(param0: number, param1: number, param2: number[], param3: number[], param4: number): boolean;
}
