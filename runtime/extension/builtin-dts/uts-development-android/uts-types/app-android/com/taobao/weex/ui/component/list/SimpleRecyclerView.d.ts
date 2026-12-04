import WXRecyclerView from '../../../../../../com/taobao/weex/ui/view/listview/WXRecyclerView';
import Context from '../../../../../../android/content/Context';
import ListComponentView from '../../../../../../com/taobao/weex/ui/component/list/ListComponentView';
import RecyclerViewBaseAdapter from '../../../../../../com/taobao/weex/ui/view/listview/adapter/RecyclerViewBaseAdapter';
import WXCell from '../../../../../../com/taobao/weex/ui/component/list/WXCell';
import Class from '../../../../../../java/lang/Class';
export default class SimpleRecyclerView extends WXRecyclerView implements ListComponentView {
    public static class: Class<SimpleRecyclerView>;
    public constructor(param0: Context);
    public notifyStickyShow(param0: WXCell): void;
    public getRecyclerViewBaseAdapter(): RecyclerViewBaseAdapter<any>;
    public setRecyclerViewBaseAdapter(param0: RecyclerViewBaseAdapter<any>): void;
    public updateStickyView(param0: number): void;
    public notifyStickyRemove(param0: WXCell): void;
    public getInnerView(): WXRecyclerView;
}
