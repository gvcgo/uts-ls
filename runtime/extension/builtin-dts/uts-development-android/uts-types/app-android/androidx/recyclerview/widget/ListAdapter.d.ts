import List from '../../../java/util/List';
import AsyncDifferConfig from '../../../androidx/recyclerview/widget/AsyncDifferConfig';
import Adapter from '../../../androidx/recyclerview/widget/RecyclerView/Adapter';
import ItemCallback from '../../../androidx/recyclerview/widget/DiffUtil/ItemCallback';
import Object from '../../../java/lang/Object';
import AsyncListDiffer from '../../../androidx/recyclerview/widget/AsyncListDiffer';
import Class from '../../../java/lang/Class';
import ListListener from '../../../androidx/recyclerview/widget/AsyncListDiffer/ListListener';
import Runnable from '../../../java/lang/Runnable';
export default class ListAdapter<T, H> extends Adapter {
    public static class: Class<ListAdapter<any, any>>;
    public mDiffer: AsyncListDiffer<any>;
    protected constructor(param0: ItemCallback<any>);
    protected constructor(param0: AsyncDifferConfig<any>);
    protected getItem(param0: number): Object;
    public getCurrentList(): List<any>;
    public getItemCount(): number;
    public onCurrentListChanged(param0: List<any>, param1: List<any>): void;
    public submitList(param0: List<any>): void;
    public submitList(param0: List<any>, param1: Runnable): void;
}
