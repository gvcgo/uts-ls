import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import WXDiv from '../../../../../com/taobao/weex/ui/component/WXDiv';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import WXFrameLayout from '../../../../../com/taobao/weex/ui/view/WXFrameLayout';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
export default class WXA extends WXDiv {
    public static class: Class<WXA>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>);
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: string, param3: boolean, param4: BasicComponentData<any>);
    protected setProperty(param0: string, param1: Object): boolean;
    protected onHostViewInitialized(param0: View): void;
    protected onHostViewInitialized(param0: WXFrameLayout): void;
}
