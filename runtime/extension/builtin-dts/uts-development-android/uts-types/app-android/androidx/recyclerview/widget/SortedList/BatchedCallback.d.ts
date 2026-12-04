import BatchingListUpdateCallback from '../../../../androidx/recyclerview/widget/BatchingListUpdateCallback';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Callback from '../../../../androidx/recyclerview/widget/SortedList/Callback';
export default class BatchedCallback extends Callback {
    public static class: Class<BatchedCallback>;
    public mWrappedCallback: Callback;
    public constructor(param0: Callback);
    public onChanged(param0: number, param1: number, param2: Object): void;
    public compare(param0: Object, param1: Object): number;
    public onInserted(param0: number, param1: number): void;
    public onMoved(param0: number, param1: number): void;
    public dispatchLastEvent(): void;
    public onRemoved(param0: number, param1: number): void;
    public areContentsTheSame(param0: Object, param1: Object): boolean;
    public areItemsTheSame(param0: Object, param1: Object): boolean;
    public getChangePayload(param0: Object, param1: Object): Object;
    public onChanged(param0: number, param1: number): void;
}
