import Builder from '../../../androidx/recyclerview/widget/AsyncDifferConfig/Builder';
import Executor from '../../../java/util/concurrent/Executor';
import ItemCallback from '../../../androidx/recyclerview/widget/DiffUtil/ItemCallback';
import Class from '../../../java/lang/Class';
export default class AsyncDifferConfig<T> {
    public static class: Class<AsyncDifferConfig<any>>;
    static Builder: typeof Builder;
    public constructor(param0: Executor, param1: Executor, param2: ItemCallback<any>);
    public getDiffCallback(): ItemCallback<any>;
    public getBackgroundThreadExecutor(): Executor;
    public getMainThreadExecutor(): Executor;
}
