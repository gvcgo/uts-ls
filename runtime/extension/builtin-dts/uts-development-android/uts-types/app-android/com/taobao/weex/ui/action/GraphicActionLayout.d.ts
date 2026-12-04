import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import GraphicPosition from '../../../../../com/taobao/weex/ui/action/GraphicPosition';
import Class from '../../../../../java/lang/Class';
import BasicGraphicAction from '../../../../../com/taobao/weex/ui/action/BasicGraphicAction';
import GraphicSize from '../../../../../com/taobao/weex/ui/action/GraphicSize';
export default class GraphicActionLayout extends BasicGraphicAction {
    public static class: Class<GraphicActionLayout>;
    public constructor(param0: WXSDKInstance, param1: string, param2: GraphicPosition, param3: GraphicSize, param4: boolean);
    public executeAction(): void;
}
