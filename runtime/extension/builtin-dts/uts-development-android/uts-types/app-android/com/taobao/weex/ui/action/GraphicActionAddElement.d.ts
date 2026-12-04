import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Set from '../../../../../java/util/Set';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import Map from '../../../../../java/util/Map';
import GraphicPosition from '../../../../../com/taobao/weex/ui/action/GraphicPosition';
import Class from '../../../../../java/lang/Class';
import GraphicSize from '../../../../../com/taobao/weex/ui/action/GraphicSize';
import GraphicActionAbstractAddElement from '../../../../../com/taobao/weex/ui/action/GraphicActionAbstractAddElement';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class GraphicActionAddElement extends GraphicActionAbstractAddElement {
    public static class: Class<GraphicActionAddElement>;
    public constructor(param0: WXSDKInstance, param1: string, param2: string, param3: string, param4: number, param5: Map<any, any>, param6: Map<any, any>, param7: Set<any>, param8: number[], param9: number[], param10: number[]);
    public setIndex(param0: number): void;
    public executeAction(): void;
    public setRTL(param0: boolean): void;
    public setPosition(param0: GraphicPosition): void;
    public setSize(param0: GraphicSize): void;
}
