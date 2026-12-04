import Adapter from '../../../androidx/recyclerview/widget/RecyclerView/Adapter';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Callback from '../../../androidx/recyclerview/widget/SortedList/Callback';
export default class SortedListAdapterCallback extends Callback {
    public static class: Class<SortedListAdapterCallback>;
    public mAdapter: Adapter<any>;
    public constructor(param0: Adapter<any>);
    public onChanged(param0: number, param1: number, param2: Object): void;
    public onChanged(param0: number, param1: number): void;
    public onInserted(param0: number, param1: number): void;
    public onMoved(param0: number, param1: number): void;
    public onRemoved(param0: number, param1: number): void;
}
