import View from '../../../../../../../android/view/View';
import Class from '../../../../../../../java/lang/Class';
import ViewHolder from '../../../../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import WeakReference from '../../../../../../../java/lang/ref/WeakReference';
import WXComponent from '../../../../../../../com/taobao/weex/ui/component/WXComponent';
export default class ListBaseViewHolder extends ViewHolder {
    public static class: Class<ListBaseViewHolder>;
    public constructor(param0: WXComponent<any>, param1: number, param2: boolean);
    public constructor(param0: View, param1: number);
    public constructor(param0: WXComponent<any>, param1: number);
    public getView(): View;
    public recycled(): void;
    public isFullSpan(): boolean;
    public setComponentUsing(param0: boolean): void;
    public bindData(param0: WXComponent<any>): void;
    public getViewType(): number;
    public canRecycled(): boolean;
    public getComponent(): WXComponent<any>;
    public isRecycled(): boolean;
}
