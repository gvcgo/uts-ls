import ViewParent from '../../../android/view/ViewParent';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default class NestedScrollingChildHelper {
    public static class: Class<NestedScrollingChildHelper>;
    public constructor(param0: View);
    public stopNestedScroll(param0: number): void;
    public dispatchNestedPreScroll(param0: number, param1: number, param2: number[], param3: number[]): boolean;
    public isNestedScrollingEnabled(): boolean;
    public setNestedScrollingEnabled(param0: boolean): void;
    public hasNestedScrollingParent(): boolean;
    public dispatchNestedPreScroll(param0: number, param1: number, param2: number[], param3: number[], param4: number): boolean;
    public dispatchNestedScroll(param0: number, param1: number, param2: number, param3: number, param4: number[], param5: number, param6: number[]): void;
    public dispatchNestedScroll(param0: number, param1: number, param2: number, param3: number, param4: number[], param5: number): boolean;
    public dispatchNestedPreFling(param0: number, param1: number): boolean;
    public dispatchNestedFling(param0: number, param1: number, param2: boolean): boolean;
    public onDetachedFromWindow(): void;
    public startNestedScroll(param0: number, param1: number): boolean;
    public dispatchNestedScroll(param0: number, param1: number, param2: number, param3: number, param4: number[]): boolean;
    public hasNestedScrollingParent(param0: number): boolean;
    public stopNestedScroll(): void;
    public onStopNestedScroll(param0: View): void;
    public startNestedScroll(param0: number): boolean;
}
