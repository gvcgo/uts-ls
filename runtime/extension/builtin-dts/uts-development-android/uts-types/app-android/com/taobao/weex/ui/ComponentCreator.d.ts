import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../java/lang/Class';
import WXVContainer from '../../../../com/taobao/weex/ui/component/WXVContainer';
import WXComponent from '../../../../com/taobao/weex/ui/component/WXComponent';
import BasicComponentData from '../../../../com/taobao/weex/ui/action/BasicComponentData';
export default interface ComponentCreator {
    createInstance(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>): WXComponent<any>;
}
