import ItemTouchUIUtil from '../../../androidx/recyclerview/widget/ItemTouchUIUtil';
import View from '../../../android/view/View';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
import RecyclerView from '../../../androidx/recyclerview/widget/RecyclerView';
export default class ItemTouchUIUtilImpl implements ItemTouchUIUtil {
    public static class: Class<ItemTouchUIUtilImpl>;
    public static INSTANCE: ItemTouchUIUtil;
    public constructor();
    public onSelected(param0: View): void;
    public onDraw(param0: Canvas, param1: RecyclerView, param2: View, param3: number, param4: number, param5: number, param6: boolean): void;
    public onDrawOver(param0: Canvas, param1: RecyclerView, param2: View, param3: number, param4: number, param5: number, param6: boolean): void;
    public clearView(param0: View): void;
}
