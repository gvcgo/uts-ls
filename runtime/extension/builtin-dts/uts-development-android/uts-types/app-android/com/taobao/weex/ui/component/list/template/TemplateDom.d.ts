import Map from '../../../../../../../java/util/Map';
import View from '../../../../../../../android/view/View';
import Class from '../../../../../../../java/lang/Class';
import WXComponent from '../../../../../../../com/taobao/weex/ui/component/WXComponent';
export default class TemplateDom {
    public static class: Class<TemplateDom>;
    public static KEY_RESET_ANIMATION: string;
    public static VIRTUAL_DOM_IDENTIFY: string;
    public static KEY_TYPE: string;
    public static KEY_ATTRS: string;
    public static ATTACH_CELL_SLOT: string;
    public static SEPARATOR: string;
    public static KEY_VIRTUAL_DOM_REF: string;
    public static DETACH_CELL_SLOT: string;
    public static ATTRS_KEY_REF: string;
    public constructor();
    public static isVirtualDomRef(param0: string): boolean;
    public static genKeyVirtualDomRef(param0: string, param1: number, param2: string): string;
    public static toMap(param0: string, param1: number, param2: WXComponent<any>): Map<any, any>;
    public static findAllComponentRefs(param0: string, param1: number, param2: WXComponent<any>): Map<any, any>;
    public static findVirtualComponentByVRef(param0: string, param1: string): WXComponent<any>;
    public static resetAnimaiton(param0: View): void;
    public static findComponentByViewTreeKey(param0: WXComponent<any>, param1: string): WXComponent<any>;
}
