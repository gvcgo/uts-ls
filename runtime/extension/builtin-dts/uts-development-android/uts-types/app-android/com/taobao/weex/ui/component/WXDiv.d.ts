import Context from '../../../../../android/content/Context';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import Ceator from '../../../../../com/taobao/weex/ui/component/WXDiv/Ceator';
import WidgetGroup from '../../../../../com/taobao/weex/ui/flat/widget/WidgetGroup';
import FlatComponent from '../../../../../com/taobao/weex/ui/flat/FlatComponent';
import WXFrameLayout from '../../../../../com/taobao/weex/ui/view/WXFrameLayout';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import Widget from '../../../../../com/taobao/weex/ui/flat/widget/Widget';
import WidgetContainer from '../../../../../com/taobao/weex/ui/flat/WidgetContainer';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
export default class WXDiv extends WidgetContainer implements FlatComponent {
    public static class: Class<WXDiv>;
    static Ceator: typeof Ceator;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>);
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: string, param3: boolean, param4: BasicComponentData<any>);
    public promoteToView(param0: boolean): boolean;
    public intendToBeFlatContainer(): boolean;
    public unmountFlatGUI(): void;
    public getOrCreateFlatWidget(): WidgetGroup;
    public isVirtualComponent(): boolean;
    protected initComponentHostView(param0: Context): WXFrameLayout;
    protected mountFlatGUI(): void;
    public getOrCreateFlatWidget(): Widget;
    protected initComponentHostView(param0: Context): View;
}
