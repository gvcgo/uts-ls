import State from '../../../../androidx/recyclerview/widget/RecyclerView/State';
import Rect from '../../../../android/graphics/Rect';
import View from '../../../../android/view/View';
import Canvas from '../../../../android/graphics/Canvas';
import Class from '../../../../java/lang/Class';
import RecyclerView from '../../../../androidx/recyclerview/widget/RecyclerView';
export default class ItemDecoration {
    public static class: Class<ItemDecoration>;
    public constructor();
    public onDraw(param0: Canvas, param1: RecyclerView): void;
    public onDraw(param0: Canvas, param1: RecyclerView, param2: State): void;
    public onDrawOver(param0: Canvas, param1: RecyclerView, param2: State): void;
    public getItemOffsets(param0: Rect, param1: View, param2: RecyclerView, param3: State): void;
    public getItemOffsets(param0: Rect, param1: number, param2: RecyclerView): void;
    public onDrawOver(param0: Canvas, param1: RecyclerView): void;
}
