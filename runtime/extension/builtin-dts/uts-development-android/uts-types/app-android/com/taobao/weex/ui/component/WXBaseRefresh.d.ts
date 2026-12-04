import Context from '../../../../../android/content/Context';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import View from '../../../../../android/view/View';
import WXLoadingIndicator from '../../../../../com/taobao/weex/ui/component/WXLoadingIndicator';
import Class from '../../../../../java/lang/Class';
import WXFrameLayout from '../../../../../com/taobao/weex/ui/view/WXFrameLayout';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class WXBaseRefresh extends WXVContainer {
    public static class: Class<WXBaseRefresh>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    protected initComponentHostView(param0: Context): WXFrameLayout;
    protected initComponentHostView(param0: Context): View;
    public addChild(param0: WXComponent<any>, param1: number): void;
    public addChild(param0: WXComponent<any>): void;
}
