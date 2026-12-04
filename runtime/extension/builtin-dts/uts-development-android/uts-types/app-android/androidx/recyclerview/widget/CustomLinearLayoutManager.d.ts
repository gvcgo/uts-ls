import State from '../../../androidx/recyclerview/widget/RecyclerView/State';
import Context from '../../../android/content/Context';
import Companion from '../../../androidx/recyclerview/widget/CustomLinearLayoutManager/Companion';
import View from '../../../android/view/View';
import LayoutParams from '../../../androidx/recyclerview/widget/RecyclerView/LayoutParams';
import HashMap from '../../../java/util/HashMap';
import Class from '../../../java/lang/Class';
import LinearLayoutManager from '../../../androidx/recyclerview/widget/LinearLayoutManager';
export default class CustomLinearLayoutManager extends LinearLayoutManager {
    public static class: Class<CustomLinearLayoutManager>;
    public static Companion: Companion;
    public static INVALID_SIZE: number;
    static Companion: typeof Companion;
    public constructor(param0: Context);
    public computeVerticalScrollOffset(param0: State): number;
    protected setItemSizeMaps(param0: HashMap<any, any>): void;
    public computeHorizontalScrollRange(param0: State): number;
    public computeVerticalScrollRange(param0: State): number;
    protected getItemSizeMaps(): HashMap<any, any>;
    public getSizeUntilPosition(param0: number): number;
    public computeHorizontalScrollOffset(param0: State): number;
    public getItemSizeFromAdapter(param0: number): number;
    public layoutDecoratedWithMargins(param0: View, param1: number, param2: number, param3: number, param4: number): void;
    public resetCache(): void;
}
