import { LAYOUT_MANAGER_TYPE } from '../../../../../../../com/taobao/weex/ui/view/listview/adapter/WXRecyclerViewOnScrollListener/LAYOUT_MANAGER_TYPE';
import IOnLoadMoreListener from '../../../../../../../com/taobao/weex/ui/view/listview/adapter/IOnLoadMoreListener';
import Class from '../../../../../../../java/lang/Class';
import RecyclerView from '../../../../../../../androidx/recyclerview/widget/RecyclerView';
import WeakReference from '../../../../../../../java/lang/ref/WeakReference';
import OnScrollListener from '../../../../../../../androidx/recyclerview/widget/RecyclerView/OnScrollListener';
export default class WXRecyclerViewOnScrollListener extends OnScrollListener {
    public static class: Class<WXRecyclerViewOnScrollListener>;
    protected layoutManagerType: LAYOUT_MANAGER_TYPE;
    static LAYOUT_MANAGER_TYPE: typeof LAYOUT_MANAGER_TYPE;
    public constructor(param0: IOnLoadMoreListener);
    public onScrolled(param0: RecyclerView, param1: number, param2: number): void;
    public setLayoutRTL(param0: boolean): void;
    public onScrollStateChanged(param0: RecyclerView, param1: number): void;
}
