import Widget from '../../../../../com/taobao/weex/ui/flat/widget/Widget';
import WidgetContainer from '../../../../../com/taobao/weex/ui/flat/WidgetContainer';
import Destroyable from '../../../../../com/taobao/weex/common/Destroyable';
import AndroidViewWidget from '../../../../../com/taobao/weex/ui/flat/widget/AndroidViewWidget';
import Map from '../../../../../java/util/Map';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class FlatGUIContext implements Destroyable {
    public static class: Class<FlatGUIContext>;
    public constructor();
    public register(param0: WXComponent<any>, param1: AndroidViewWidget): void;
    public getAndroidViewWidget(param0: WXComponent<any>): AndroidViewWidget;
    public destroy(): void;
    public getWidgetContainerView(param0: Widget): View;
    public register(param0: WXComponent<any>, param1: WidgetContainer<any>): void;
    public promoteToView(param0: WXComponent<any>, param1: boolean, param2: Class<any>): boolean;
    public isFlatUIEnabled(param0: WXComponent<any>): boolean;
    public getFlatComponentAncestor(param0: WXComponent<any>): WidgetContainer<any>;
    public register(param0: Widget, param1: WXComponent<any>): void;
}
