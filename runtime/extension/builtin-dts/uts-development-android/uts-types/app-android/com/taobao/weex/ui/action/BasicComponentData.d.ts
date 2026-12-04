import WXAttr from '../../../../../com/taobao/weex/dom/WXAttr';
import WXEvent from '../../../../../com/taobao/weex/dom/WXEvent';
import WXStyle from '../../../../../com/taobao/weex/dom/WXStyle';
import CSSShorthand from '../../../../../com/taobao/weex/dom/CSSShorthand';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class BasicComponentData<T> extends io.dcloud.feature.uniapp.ui.action.AbsComponentData {
    public static class: Class<BasicComponentData<any>>;
    public constructor(param0: string, param1: string, param2: string);
    public getStyles(): WXStyle;
    public getEvents(): io.dcloud.feature.uniapp.dom.AbsEvent;
    public clone(): BasicComponentData<any>;
    public getStyles(): io.dcloud.feature.uniapp.dom.AbsStyle;
    public getPadding(): io.dcloud.feature.uniapp.dom.AbsCSSShorthand;
    public getBorder(): io.dcloud.feature.uniapp.dom.AbsCSSShorthand;
    public getBorder(): CSSShorthand<any>;
    public getAttrs(): io.dcloud.feature.uniapp.dom.AbsAttr;
    public getEvents(): WXEvent;
    public clone(): io.dcloud.feature.uniapp.ui.action.AbsComponentData;
    public getMargin(): CSSShorthand<any>;
    public clone(): Object;
    public getPadding(): CSSShorthand<any>;
    public getAttrs(): WXAttr;
    public getMargin(): io.dcloud.feature.uniapp.dom.AbsCSSShorthand;
}
