import State from '../../../../../../../androidx/recyclerview/widget/RecyclerView/State';
import View from '../../../../../../../android/view/View';
import Canvas from '../../../../../../../android/graphics/Canvas';
import Class from '../../../../../../../java/lang/Class';
import RecyclerView from '../../../../../../../androidx/recyclerview/widget/RecyclerView';
import ItemDecoration from '../../../../../../../androidx/recyclerview/widget/RecyclerView/ItemDecoration';
export default class TransformItemDecoration extends ItemDecoration {
    public static class: Class<TransformItemDecoration>;
    public mScaleX: number;
    public mAlpha: number;
    public mXTranslate: number;
    public mYTranslate: number;
    public mScaleY: number;
    public mRotation: number;
    public mIsVertical: boolean;
    public constructor(param0: boolean, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number);
    public onDrawOver(param0: Canvas, param1: RecyclerView, param2: State): void;
    public onDrawOver(param0: Canvas, param1: RecyclerView): void;
}
