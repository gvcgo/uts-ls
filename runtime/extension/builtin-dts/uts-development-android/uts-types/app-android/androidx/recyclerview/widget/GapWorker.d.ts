import ThreadLocal from '../../../java/lang/ThreadLocal';
import Task from '../../../androidx/recyclerview/widget/GapWorker/Task';
import Runnable from '../../../java/lang/Runnable';
import ArrayList from '../../../java/util/ArrayList';
import ViewHolder from '../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../java/lang/Class';
import RecyclerView from '../../../androidx/recyclerview/widget/RecyclerView';
import Comparator from '../../../java/util/Comparator';
export default class GapWorker implements Runnable {
    public static class: Class<GapWorker>;
    public mPostTimeNs: number;
    public mRecyclerViews: ArrayList<any>;
    public mFrameIntervalNs: number;
    public static sGapWorker: ThreadLocal<any>;
    public static sTaskComparator: Comparator<any>;
    public constructor();
    public run(): void;
    public prefetch(param0: number): void;
    public remove(param0: RecyclerView): void;
    public postFromTraversal(param0: RecyclerView, param1: number, param2: number): void;
    public add(param0: RecyclerView): void;
    public static isPrefetchPositionAttached(param0: RecyclerView, param1: number): boolean;
}
