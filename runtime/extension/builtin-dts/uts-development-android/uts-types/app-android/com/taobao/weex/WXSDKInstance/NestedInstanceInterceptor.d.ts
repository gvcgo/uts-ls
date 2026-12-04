import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import NestedContainer from '../../../../com/taobao/weex/ui/component/NestedContainer';
import Class from '../../../../java/lang/Class';
export default interface NestedInstanceInterceptor {
    onCreateNestInstance(param0: WXSDKInstance, param1: NestedContainer): void;
}
