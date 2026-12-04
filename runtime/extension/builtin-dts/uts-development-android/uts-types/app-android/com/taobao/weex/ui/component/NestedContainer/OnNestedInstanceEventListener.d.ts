import WXSDKInstance from '../../../../../../com/taobao/weex/WXSDKInstance';
import NestedContainer from '../../../../../../com/taobao/weex/ui/component/NestedContainer';
import Class from '../../../../../../java/lang/Class';
export default interface OnNestedInstanceEventListener {
    onCreated(param0: NestedContainer, param1: WXSDKInstance): void;
    transformUrl(param0: string): string;
    onPreCreate(param0: NestedContainer, param1: string): boolean;
    onException(param0: NestedContainer, param1: string, param2: string): void;
}
