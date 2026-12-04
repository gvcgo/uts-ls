import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Map from '../../../../../java/util/Map';
import Set from '../../../../../java/util/Set';
import Class from '../../../../../java/lang/Class';
import GraphicActionAbstractAddElement from '../../../../../com/taobao/weex/ui/action/GraphicActionAbstractAddElement';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class GraphicActionCreateBody extends GraphicActionAbstractAddElement {
    public static class: Class<GraphicActionCreateBody>;
    public constructor(param0: WXSDKInstance, param1: string, param2: string, param3: Map<any, any>, param4: Map<any, any>, param5: Set<any>, param6: number[], param7: number[], param8: number[]);
    public executeAction(): void;
}
