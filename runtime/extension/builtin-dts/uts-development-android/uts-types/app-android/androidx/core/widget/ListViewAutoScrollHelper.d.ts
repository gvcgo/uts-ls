import Class from '../../../java/lang/Class';
import AutoScrollHelper from '../../../androidx/core/widget/AutoScrollHelper';
import ListView from '../../../android/widget/ListView';
export default class ListViewAutoScrollHelper extends AutoScrollHelper {
    public static class: Class<ListViewAutoScrollHelper>;
    public constructor(param0: ListView);
    public canTargetScrollHorizontally(param0: number): boolean;
    public scrollTargetBy(param0: number, param1: number): void;
    public canTargetScrollVertically(param0: number): boolean;
}
