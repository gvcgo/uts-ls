import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../../java/lang/Class';
import BasicGraphicAction from '../../../../../com/taobao/weex/ui/action/BasicGraphicAction';
export default class GraphicActionMoveElement extends BasicGraphicAction {
    public static class: Class<GraphicActionMoveElement>;
    public constructor(param0: WXSDKInstance, param1: string, param2: string, param3: number);
    public executeAction(): void;
}
