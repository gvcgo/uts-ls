import State from '../../../androidx/recyclerview/widget/RecyclerView/State';
import Rect from '../../../android/graphics/Rect';
import Context from '../../../android/content/Context';
import View from '../../../android/view/View';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
import RecyclerView from '../../../androidx/recyclerview/widget/RecyclerView';
import Drawable from '../../../android/graphics/drawable/Drawable';
import ItemDecoration from '../../../androidx/recyclerview/widget/RecyclerView/ItemDecoration';
export default class DividerItemDecoration extends ItemDecoration {
    public static class: Class<DividerItemDecoration>;
    public static HORIZONTAL: number;
    public static VERTICAL: number;
    public constructor(param0: Context, param1: number);
    public onDraw(param0: Canvas, param1: RecyclerView): void;
    public onDraw(param0: Canvas, param1: RecyclerView, param2: State): void;
    public getItemOffsets(param0: Rect, param1: View, param2: RecyclerView, param3: State): void;
    public setDrawable(param0: Drawable): void;
    public getDrawable(): Drawable;
    public getItemOffsets(param0: Rect, param1: number, param2: RecyclerView): void;
    public setOrientation(param0: number): void;
}
