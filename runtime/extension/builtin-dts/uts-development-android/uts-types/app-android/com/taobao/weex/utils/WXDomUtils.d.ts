import CSSShorthand from '../../../../com/taobao/weex/dom/CSSShorthand';
import Class from '../../../../java/lang/Class';
import WXComponent from '../../../../com/taobao/weex/ui/component/WXComponent';
export default class WXDomUtils {
    public static class: Class<WXDomUtils>;
    public constructor();
    public static getContentWidth(param0: CSSShorthand<any>, param1: CSSShorthand<any>, param2: number): number;
    public static getContentHeight(param0: WXComponent<any>): number;
    public static getContentWidth(param0: WXComponent<any>): number;
}
