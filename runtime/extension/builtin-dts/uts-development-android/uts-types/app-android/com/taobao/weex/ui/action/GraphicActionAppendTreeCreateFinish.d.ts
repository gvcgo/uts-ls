import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../../java/lang/Class';
import BasicGraphicAction from '../../../../../com/taobao/weex/ui/action/BasicGraphicAction';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class GraphicActionAppendTreeCreateFinish extends BasicGraphicAction {
    public static class: Class<GraphicActionAppendTreeCreateFinish>;
    public component: WXComponent<any>;
    public constructor(param0: WXSDKInstance, param1: string);
    public executeAction(): void;
}
