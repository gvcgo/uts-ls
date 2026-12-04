import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../java/lang/Class';
export default interface IExternalComponentGetter {
    getExternalComponentClass(param0: string, param1: WXSDKInstance): Class<any>;
}
