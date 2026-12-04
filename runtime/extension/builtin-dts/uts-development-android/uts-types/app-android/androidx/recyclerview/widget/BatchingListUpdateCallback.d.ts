import ListUpdateCallback from '../../../androidx/recyclerview/widget/ListUpdateCallback';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class BatchingListUpdateCallback implements ListUpdateCallback {
    public static class: Class<BatchingListUpdateCallback>;
    public mLastEventType: number;
    public mLastEventPosition: number;
    public mWrapped: ListUpdateCallback;
    public mLastEventPayload: Object;
    public mLastEventCount: number;
    public constructor(param0: ListUpdateCallback);
    public onChanged(param0: number, param1: number, param2: Object): void;
    public onInserted(param0: number, param1: number): void;
    public onMoved(param0: number, param1: number): void;
    public dispatchLastEvent(): void;
    public onRemoved(param0: number, param1: number): void;
}
