import WXSDKInstance from '../../../com/taobao/weex/WXSDKInstance';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface IWXRenderListener {
    onRenderSuccess(param0: WXSDKInstance, param1: number, param2: number): void;
    onException(param0: WXSDKInstance, param1: string, param2: string): void;
    onRefreshSuccess(param0: WXSDKInstance, param1: number, param2: number): void;
    onViewCreated(param0: WXSDKInstance, param1: View): void;
}
