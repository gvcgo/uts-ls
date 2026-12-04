import Widget from '../../../../../com/taobao/weex/ui/flat/widget/Widget';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import List from '../../../../../java/util/List';
import Class from '../../../../../java/lang/Class';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
export default class WidgetContainer<T> extends WXVContainer {
    public static class: Class<WidgetContainer<any>>;
    protected widgets: List<any>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>);
    public createChildViewAt(param0: number): void;
    protected mountFlatGUI(): void;
    public intendToBeFlatContainer(): boolean;
    protected unmountFlatGUI(): void;
}
