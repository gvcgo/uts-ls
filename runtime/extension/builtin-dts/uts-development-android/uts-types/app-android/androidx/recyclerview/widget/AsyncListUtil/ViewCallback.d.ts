import Class from '../../../../java/lang/Class';
export default class ViewCallback {
    public static class: Class<ViewCallback>;
    public static HINT_SCROLL_NONE: number;
    public static HINT_SCROLL_ASC: number;
    public static HINT_SCROLL_DESC: number;
    public constructor();
    public getItemRangeInto(param0: number[]): void;
    public onDataRefresh(): void;
    public onItemLoaded(param0: number): void;
    public extendRangeInto(param0: number[], param1: number[], param2: number): void;
}
