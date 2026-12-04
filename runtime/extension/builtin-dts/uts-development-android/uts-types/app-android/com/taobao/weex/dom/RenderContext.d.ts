import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../java/lang/Class';
import WXComponent from '../../../../com/taobao/weex/ui/component/WXComponent';
export default interface RenderContext {
    getInstance(): WXSDKInstance;
    getComponent(param0: string): WXComponent<any>;
    unregisterComponent(param0: string): WXComponent<any>;
}
