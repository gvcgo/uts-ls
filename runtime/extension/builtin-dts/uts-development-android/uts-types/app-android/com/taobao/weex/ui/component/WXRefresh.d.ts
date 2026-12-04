import Context from '../../../../../android/content/Context';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import WXBaseRefresh from '../../../../../com/taobao/weex/ui/component/WXBaseRefresh';
import WXFrameLayout from '../../../../../com/taobao/weex/ui/view/WXFrameLayout';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import WXOnRefreshListener from '../../../../../com/taobao/weex/ui/view/refresh/core/WXSwipeLayout/WXOnRefreshListener';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class WXRefresh extends WXBaseRefresh implements WXOnRefreshListener {
    public static class: Class<WXRefresh>;
    public static HIDE: string;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: string, param3: boolean, param4: BasicComponentData<any>);
    protected initComponentHostView(param0: Context): WXFrameLayout;
    public setDisplay(param0: string): void;
    protected setProperty(param0: string, param1: Object): boolean;
    public onPullingDown(param0: number, param1: number, param2: number): void;
    public canRecycled(): boolean;
    protected initComponentHostView(param0: Context): View;
    public getLayoutTopOffsetForSibling(): number;
    public onRefresh(): void;
}
