import State from '../../../androidx/recyclerview/widget/RecyclerView/State';
import OrientationHelper from '../../../androidx/recyclerview/widget/OrientationHelper';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import LayoutManager from '../../../androidx/recyclerview/widget/RecyclerView/LayoutManager';
export default class ScrollbarHelper {
    public static class: Class<ScrollbarHelper>;
    public static computeScrollRange(param0: State, param1: OrientationHelper, param2: View, param3: View, param4: LayoutManager, param5: boolean): number;
    public static computeScrollExtent(param0: State, param1: OrientationHelper, param2: View, param3: View, param4: LayoutManager, param5: boolean): number;
    public static computeScrollOffset(param0: State, param1: OrientationHelper, param2: View, param3: View, param4: LayoutManager, param5: boolean, param6: boolean): number;
}
