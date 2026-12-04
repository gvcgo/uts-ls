import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import CSSShorthand from '../../../../../com/taobao/weex/dom/CSSShorthand';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import BasicGraphicAction from '../../../../../com/taobao/weex/ui/action/BasicGraphicAction';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class GraphicActionUpdateStyle extends BasicGraphicAction {
    public static class: Class<GraphicActionUpdateStyle>;
    public constructor(param0: WXSDKInstance, param1: string, param2: Map<any, any>, param3: Map<any, any>, param4: Map<any, any>, param5: Map<any, any>);
    public constructor(param0: WXSDKInstance, param1: string, param2: Map<any, any>, param3: CSSShorthand<any>, param4: CSSShorthand<any>, param5: CSSShorthand<any>, param6: boolean);
    public constructor(param0: WXSDKInstance, param1: string, param2: Map<any, any>, param3: Map<any, any>, param4: Map<any, any>, param5: Map<any, any>, param6: boolean);
    public executeAction(): void;
}
