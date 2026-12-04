import CenteredArray from '../../../androidx/recyclerview/widget/DiffUtil/CenteredArray';
import ItemCallback from '../../../androidx/recyclerview/widget/DiffUtil/ItemCallback';
import Snake from '../../../androidx/recyclerview/widget/DiffUtil/Snake';
import Range from '../../../androidx/recyclerview/widget/DiffUtil/Range';
import Class from '../../../java/lang/Class';
import DiffResult from '../../../androidx/recyclerview/widget/DiffUtil/DiffResult';
import Callback from '../../../androidx/recyclerview/widget/DiffUtil/Callback';
import Comparator from '../../../java/util/Comparator';
export default class DiffUtil {
    public static class: Class<DiffUtil>;
    static ItemCallback: typeof ItemCallback;
    static Callback: typeof Callback;
    static DiffResult: typeof DiffResult;
    public static calculateDiff(param0: Callback): DiffResult;
    public static calculateDiff(param0: Callback, param1: boolean): DiffResult;
}
