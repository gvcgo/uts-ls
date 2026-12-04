import Class from '../../../../../java/lang/Class';
export default interface NestedScrollingChild {
    dispatchNestedPreFling(param0: number, param1: number): boolean;
    stopNestedScroll(): void;
    dispatchNestedFling(param0: number, param1: number, param2: boolean): boolean;
    dispatchNestedPreScroll(param0: number, param1: number, param2: number[], param3: number[]): boolean;
    isNestedScrollingEnabled(): boolean;
    setNestedScrollingEnabled(param0: boolean): void;
    startNestedScroll(param0: number): boolean;
    hasNestedScrollingParent(): boolean;
    dispatchNestedScroll(param0: number, param1: number, param2: number, param3: number, param4: number[]): boolean;
}
