import WXAttr from '../../../../../../com/taobao/weex/dom/WXAttr';
import WXEvent from '../../../../../../com/taobao/weex/dom/WXEvent';
import BasicComponentData from '../../../../../../com/taobao/weex/ui/action/BasicComponentData';
import WXStyle from '../../../../../../com/taobao/weex/dom/WXStyle';
import CSSShorthand from '../../../../../../com/taobao/weex/dom/CSSShorthand';
import Class from '../../../../../../java/lang/Class';
export default class WXBasicComponent<T> extends io.dcloud.feature.uniapp.ui.component.AbsBasicComponent {
    public static class: Class<WXBasicComponent<any>>;
    public constructor(param0: io.dcloud.feature.uniapp.ui.action.AbsComponentData);
    public getStyles(): WXStyle;
    public getEvents(): io.dcloud.feature.uniapp.dom.AbsEvent;
    public getStyles(): io.dcloud.feature.uniapp.dom.AbsStyle;
    public getPadding(): io.dcloud.feature.uniapp.dom.AbsCSSShorthand;
    public getBorder(): io.dcloud.feature.uniapp.dom.AbsCSSShorthand;
    public getBorder(): CSSShorthand<any>;
    public getAttrs(): io.dcloud.feature.uniapp.dom.AbsAttr;
    public getEvents(): WXEvent;
    public getMargin(): CSSShorthand<any>;
    public getBasicComponentData(): io.dcloud.feature.uniapp.ui.action.AbsComponentData;
    public getBasicComponentData(): BasicComponentData<any>;
    public getPadding(): CSSShorthand<any>;
    public getAttrs(): WXAttr;
    public getMargin(): io.dcloud.feature.uniapp.dom.AbsCSSShorthand;
}
