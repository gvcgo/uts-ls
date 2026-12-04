import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import List from '../../../../../java/util/List';
import Class from '../../../../../java/lang/Class';
import BasicGraphicAction from '../../../../../com/taobao/weex/ui/action/BasicGraphicAction';
export default class GraphicActionBatchAction extends BasicGraphicAction {
    public static class: Class<GraphicActionBatchAction>;
    public constructor(param0: WXSDKInstance, param1: string, param2: List<any>);
    public executeAction(): void;
}
