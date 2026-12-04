import ListUpdateCallback from '../../../androidx/recyclerview/widget/ListUpdateCallback';
import Adapter from '../../../androidx/recyclerview/widget/RecyclerView/Adapter';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class AdapterListUpdateCallback implements ListUpdateCallback {
    public static class: Class<AdapterListUpdateCallback>;
    public constructor(param0: Adapter<any>);
    public onChanged(param0: number, param1: number, param2: Object): void;
    public onInserted(param0: number, param1: number): void;
    public onMoved(param0: number, param1: number): void;
    public onRemoved(param0: number, param1: number): void;
}
