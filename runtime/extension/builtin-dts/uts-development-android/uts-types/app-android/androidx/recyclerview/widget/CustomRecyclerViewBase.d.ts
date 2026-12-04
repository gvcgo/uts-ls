import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import RecyclerViewBase from '../../../androidx/recyclerview/widget/RecyclerViewBase';
export default class CustomRecyclerViewBase extends RecyclerViewBase {
    public static class: Class<CustomRecyclerViewBase>;
    public constructor(param0: Context, param1: string);
    public constructor(param0: Context, param1: string, param2: AttributeSet | undefined);
    protected onLayout(param0: boolean, param1: number, param2: number, param3: number, param4: number): void;
    public getStateInfo(): string;
    public dispatchLayout(): void;
    public getRecyclerId(): string;
    public onBatchComplete(): void;
    public scrollToPositionWithOffset(param0: number, param1: number): void;
    public disableRecycle(param0: View): void;
    public onBatchStart(): void;
    public exceptionLabel(): string;
}
