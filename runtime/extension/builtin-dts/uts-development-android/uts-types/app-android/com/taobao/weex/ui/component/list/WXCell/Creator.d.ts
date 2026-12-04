import WXSDKInstance from '../../../../../../../com/taobao/weex/WXSDKInstance';
import ComponentCreator from '../../../../../../../com/taobao/weex/ui/ComponentCreator';
import Class from '../../../../../../../java/lang/Class';
import WXVContainer from '../../../../../../../com/taobao/weex/ui/component/WXVContainer';
import WXComponent from '../../../../../../../com/taobao/weex/ui/component/WXComponent';
import BasicComponentData from '../../../../../../../com/taobao/weex/ui/action/BasicComponentData';
export default class Creator implements ComponentCreator {
    public static class: Class<Creator>;
    public constructor();
    public createInstance(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>): WXComponent<any>;
}
