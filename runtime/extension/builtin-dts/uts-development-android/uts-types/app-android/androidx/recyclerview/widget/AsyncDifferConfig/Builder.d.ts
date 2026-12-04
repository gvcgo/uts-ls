import Executor from '../../../../java/util/concurrent/Executor';
import AsyncDifferConfig from '../../../../androidx/recyclerview/widget/AsyncDifferConfig';
import ItemCallback from '../../../../androidx/recyclerview/widget/DiffUtil/ItemCallback';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class Builder<T> {
    public static class: Class<Builder<any>>;
    public constructor(param0: ItemCallback<any>);
    public setBackgroundThreadExecutor(param0: Executor): Builder<any>;
    public build(): AsyncDifferConfig<any>;
    public setMainThreadExecutor(param0: Executor): Builder<any>;
}
