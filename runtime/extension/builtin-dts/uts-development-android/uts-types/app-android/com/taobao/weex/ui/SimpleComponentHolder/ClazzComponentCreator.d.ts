import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import ComponentCreator from '../../../../../com/taobao/weex/ui/ComponentCreator';
import Boolean from '../../../../../java/lang/Boolean';
import Class from '../../../../../java/lang/Class';
import Constructor from '../../../../../java/lang/reflect/Constructor';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
export default class ClazzComponentCreator implements ComponentCreator {
    public static class: Class<ClazzComponentCreator>;
    public constructor(param0: Class<any>);
    public createInstance(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>): WXComponent<any>;
}
