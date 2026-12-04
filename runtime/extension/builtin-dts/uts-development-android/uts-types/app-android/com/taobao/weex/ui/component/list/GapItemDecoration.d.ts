import Rect from '../../../../../../android/graphics/Rect';
import State from '../../../../../../androidx/recyclerview/widget/RecyclerView/State';
import WXListComponent from '../../../../../../com/taobao/weex/ui/component/list/WXListComponent';
import View from '../../../../../../android/view/View';
import Class from '../../../../../../java/lang/Class';
import RecyclerView from '../../../../../../androidx/recyclerview/widget/RecyclerView';
import ItemDecoration from '../../../../../../androidx/recyclerview/widget/RecyclerView/ItemDecoration';
export default class GapItemDecoration extends ItemDecoration {
    public static class: Class<GapItemDecoration>;
    public constructor(param0: WXListComponent);
    public getItemOffsets(param0: Rect, param1: View, param2: RecyclerView, param3: State): void;
    public getItemOffsets(param0: Rect, param1: number, param2: RecyclerView): void;
}
