import Context from '../../../../../android/content/Context';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import FrameLayout from '../../../../../android/widget/FrameLayout';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import Wrapper from '../../../../../com/taobao/weex/ui/view/WXVideoView/Wrapper';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class WXVideo extends WXComponent {
    public static class: Class<WXVideo>;
    public mPrepared: boolean;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: string, param3: boolean, param4: BasicComponentData<any>);
    public notifyAppearStateChange(param0: string, param1: string): void;
    protected initComponentHostView(param0: Context): FrameLayout;
    protected setProperty(param0: string, param1: Object): boolean;
    public destroy(): void;
    public setControls(param0: string): void;
    public setPlaystatus(param0: string): void;
    public setAutoPlay(param0: boolean): void;
    public setSrc(param0: string): void;
    public bindData(param0: WXComponent<any>): void;
    protected initComponentHostView(param0: Context): View;
}
