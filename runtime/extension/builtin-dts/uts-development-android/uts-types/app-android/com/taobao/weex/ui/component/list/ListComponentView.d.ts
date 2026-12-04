import WXRecyclerView from '../../../../../../com/taobao/weex/ui/view/listview/WXRecyclerView';
import RecyclerViewBaseAdapter from '../../../../../../com/taobao/weex/ui/view/listview/adapter/RecyclerViewBaseAdapter';
import WXCell from '../../../../../../com/taobao/weex/ui/component/list/WXCell';
import Class from '../../../../../../java/lang/Class';
export default interface ListComponentView {
    notifyStickyShow(param0: WXCell): void;
    getRecyclerViewBaseAdapter(): RecyclerViewBaseAdapter<any>;
    setRecyclerViewBaseAdapter(param0: RecyclerViewBaseAdapter<any>): void;
    updateStickyView(param0: number): void;
    notifyStickyRemove(param0: WXCell): void;
    getInnerView(): WXRecyclerView;
}
