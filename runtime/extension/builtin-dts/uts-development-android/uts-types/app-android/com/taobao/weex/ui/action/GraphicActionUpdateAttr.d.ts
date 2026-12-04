import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import BasicGraphicAction from '../../../../../com/taobao/weex/ui/action/BasicGraphicAction';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class GraphicActionUpdateAttr extends BasicGraphicAction {
    public static class: Class<GraphicActionUpdateAttr>;
    public constructor(param0: WXSDKInstance, param1: string, param2: Map<any, any>);
    public executeAction(): void;
}
