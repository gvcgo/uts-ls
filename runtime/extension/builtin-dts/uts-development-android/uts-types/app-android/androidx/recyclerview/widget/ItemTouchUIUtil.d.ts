import View from '../../../android/view/View';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
import RecyclerView from '../../../androidx/recyclerview/widget/RecyclerView';
export default interface ItemTouchUIUtil {
    onSelected(param0: View): void;
    onDraw(param0: Canvas, param1: RecyclerView, param2: View, param3: number, param4: number, param5: number, param6: boolean): void;
    onDrawOver(param0: Canvas, param1: RecyclerView, param2: View, param3: number, param4: number, param5: number, param6: boolean): void;
    clearView(param0: View): void;
}
