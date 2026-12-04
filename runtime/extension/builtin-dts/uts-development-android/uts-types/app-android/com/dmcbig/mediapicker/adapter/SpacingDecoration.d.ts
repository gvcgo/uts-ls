import Rect from '../../../../android/graphics/Rect';
import State from '../../../../androidx/recyclerview/widget/RecyclerView/State';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import RecyclerView from '../../../../androidx/recyclerview/widget/RecyclerView';
import ItemDecoration from '../../../../androidx/recyclerview/widget/RecyclerView/ItemDecoration';
export default class SpacingDecoration extends ItemDecoration {
    public static class: Class<SpacingDecoration>;
    public constructor(param0: number, param1: number);
    public getItemOffsets(param0: Rect, param1: View, param2: RecyclerView, param3: State): void;
    public getItemOffsets(param0: Rect, param1: number, param2: RecyclerView): void;
}
