import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Set from '../../../../../java/util/Set';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import BasicGraphicAction from '../../../../../com/taobao/weex/ui/action/BasicGraphicAction';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class GraphicActionAbstractAddElement extends BasicGraphicAction {
    public static class: Class<GraphicActionAbstractAddElement>;
    protected mStyle: Map<any, any>;
    protected mPaddings: number[];
    protected mEvents: Set<any>;
    protected mIndex: number;
    protected mComponentType: string;
    protected mAttributes: Map<any, any>;
    protected mParentRef: string;
    protected mBorders: number[];
    protected mMargins: number[];
    public constructor(param0: WXSDKInstance, param1: string);
    public getAttributes(): Map<any, any>;
    public executeAction(): void;
    public getStyle(): Map<any, any>;
    public getParentRef(): string;
    public getIndex(): number;
    protected createComponent(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>): WXComponent<any>;
    public getComponentType(): string;
    public getEvents(): Set<any>;
}
