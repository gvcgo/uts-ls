import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import ViewGroup from '../../../android/view/ViewGroup';
export default class NestedScrollingParentHelper {
    public static class: Class<NestedScrollingParentHelper>;
    public constructor(param0: ViewGroup);
    public onStopNestedScroll(param0: View): void;
    public onNestedScrollAccepted(param0: View, param1: View, param2: number, param3: number): void;
    public getNestedScrollAxes(): number;
    public onStopNestedScroll(param0: View, param1: number): void;
    public onNestedScrollAccepted(param0: View, param1: View, param2: number): void;
}
