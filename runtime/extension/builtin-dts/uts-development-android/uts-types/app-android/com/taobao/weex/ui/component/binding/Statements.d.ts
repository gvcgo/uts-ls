import ThreadLocal from '../../../../../../java/lang/ThreadLocal';
import ArrayStack from '../../../../../../com/taobao/weex/el/parse/ArrayStack';
import WXVContainer from '../../../../../../com/taobao/weex/ui/component/WXVContainer';
import List from '../../../../../../java/util/List';
import Map from '../../../../../../java/util/Map';
import Object from '../../../../../../java/lang/Object';
import JSONObject from '../../../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../../../java/lang/Class';
import CellRenderContext from '../../../../../../com/taobao/weex/ui/component/list/template/CellRenderContext';
import WXComponent from '../../../../../../com/taobao/weex/ui/component/WXComponent';
import ArrayMap from '../../../../../../androidx/collection/ArrayMap';
export default class Statements {
    public static class: Class<Statements>;
    public constructor();
    public static doRender(param0: WXComponent<any>, param1: CellRenderContext): List<any>;
    public static getComponentId(param0: WXComponent<any>): string;
    public static parseStatementsToken(param0: WXComponent<any>): void;
    public static renderBindingAttrs(param0: ArrayMap<any, any>, param1: ArrayStack<any>): Map<any, any>;
    public static doInitCompontent(param0: List<any>): void;
    public static getBindingEventArgs(param0: ArrayStack<any>, param1: Object): List<any>;
    public static copyComponentTree(param0: WXComponent<any>): WXComponent<any>;
    public static initLazyComponent(param0: WXComponent<any>, param1: WXVContainer<any>): void;
    public static renderProps(param0: JSONObject, param1: ArrayStack<any>): Map<any, any>;
}
