import Context from '../../../../../android/content/Context';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import WXBaseRefresh from '../../../../../com/taobao/weex/ui/component/WXBaseRefresh';
import WXFrameLayout from '../../../../../com/taobao/weex/ui/view/WXFrameLayout';
import WXOnLoadingListener from '../../../../../com/taobao/weex/ui/view/refresh/core/WXSwipeLayout/WXOnLoadingListener';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class WXLoading extends WXBaseRefresh implements WXOnLoadingListener {
    public static class: Class<WXLoading>;
    public static HIDE: string;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    protected initComponentHostView(param0: Context): WXFrameLayout;
    protected setHostLayoutParams(param0: View, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number): void;
    public setDisplay(param0: string): void;
    protected setProperty(param0: string, param1: Object): boolean;
    protected setHostLayoutParams(param0: WXFrameLayout, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number): void;
    public onPullingUp(param0: number, param1: number, param2: number): void;
    public canRecycled(): boolean;
    protected initComponentHostView(param0: Context): View;
    public onLoading(): void;
}
