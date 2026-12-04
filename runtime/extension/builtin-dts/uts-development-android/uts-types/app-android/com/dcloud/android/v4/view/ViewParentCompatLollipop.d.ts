import ViewParent from '../../../../../android/view/ViewParent';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
export default class ViewParentCompatLollipop {
    public static class: Class<ViewParentCompatLollipop>;
    public constructor();
    public static onNestedScrollAccepted(param0: ViewParent, param1: View, param2: View, param3: number): void;
    public static onNestedScroll(param0: ViewParent, param1: View, param2: number, param3: number, param4: number, param5: number): void;
    public static onNestedPreFling(param0: ViewParent, param1: View, param2: number, param3: number): boolean;
    public static onNestedPreScroll(param0: ViewParent, param1: View, param2: number, param3: number, param4: number[]): void;
    public static onStartNestedScroll(param0: ViewParent, param1: View, param2: View, param3: number): boolean;
    public static onNestedFling(param0: ViewParent, param1: View, param2: number, param3: number, param4: boolean): boolean;
    public static onStopNestedScroll(param0: ViewParent, param1: View): void;
}
