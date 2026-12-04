import ListUpdateCallback from '../../../androidx/recyclerview/widget/ListUpdateCallback';
import Executor from '../../../java/util/concurrent/Executor';
import Adapter from '../../../androidx/recyclerview/widget/RecyclerView/Adapter';
import AsyncDifferConfig from '../../../androidx/recyclerview/widget/AsyncDifferConfig';
import DiffResult from '../../../androidx/recyclerview/widget/DiffUtil/DiffResult';
import Runnable from '../../../java/lang/Runnable';
import ListListener from '../../../androidx/recyclerview/widget/AsyncListDiffer/ListListener';
import List from '../../../java/util/List';
import ItemCallback from '../../../androidx/recyclerview/widget/DiffUtil/ItemCallback';
import Class from '../../../java/lang/Class';
export default class AsyncListDiffer<T> {
    public static class: Class<AsyncListDiffer<any>>;
    public mConfig: AsyncDifferConfig<any>;
    public mMainThreadExecutor: Executor;
    public mMaxScheduledGeneration: number;
    static ListListener: typeof ListListener;
    public constructor(param0: Adapter<any>, param1: ItemCallback<any>);
    public constructor(param0: ListUpdateCallback, param1: AsyncDifferConfig<any>);
    public getCurrentList(): List<any>;
    public addListListener(param0: ListListener<any>): void;
    public submitList(param0: List<any>): void;
    public submitList(param0: List<any>, param1: Runnable): void;
    public removeListListener(param0: ListListener<any>): void;
    public latchList(param0: List<any>, param1: DiffResult, param2: Runnable): void;
}
