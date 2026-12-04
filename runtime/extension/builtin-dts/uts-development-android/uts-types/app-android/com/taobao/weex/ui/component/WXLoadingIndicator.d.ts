import Context from '../../../../../android/content/Context';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import CircleProgressBar from '../../../../../com/taobao/weex/ui/view/refresh/circlebar/CircleProgressBar';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class WXLoadingIndicator extends WXComponent {
    public static class: Class<WXLoadingIndicator>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    public setAnimating(param0: boolean): void;
    protected setProperty(param0: string, param1: Object): boolean;
    public destroy(): void;
    public setColor(param0: string): void;
    protected initComponentHostView(param0: Context): View;
    protected initComponentHostView(param0: Context): CircleProgressBar;
}
