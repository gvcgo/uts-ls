import Context from '../../../../../../../android/content/Context';
import BaseBounceView from '../../../../../../../com/taobao/weex/ui/view/refresh/wrapper/BaseBounceView';
import WXScrollView from '../../../../../../../com/taobao/weex/ui/view/WXScrollView';
import View from '../../../../../../../android/view/View';
import Class from '../../../../../../../java/lang/Class';
import WXBaseScroller from '../../../../../../../com/taobao/weex/ui/component/WXBaseScroller';
export default class BounceScrollerView extends BaseBounceView {
    public static class: Class<BounceScrollerView>;
    public constructor(param0: Context, param1: number, param2: WXBaseScroller);
    public setInnerView(param0: Context): View;
    public onLoadmoreComplete(): void;
    public onRefreshingComplete(): void;
    public setInnerView(param0: Context): WXScrollView;
}
