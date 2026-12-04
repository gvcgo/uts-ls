import JSONArray from '../../../../../com/alibaba/fastjson/JSONArray';
import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import JSONObject from '../../../../../com/alibaba/fastjson/JSONObject';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class WXDomModule extends WXModule {
    public static class: Class<WXDomModule>;
    public static GET_COMPONENT_RECT: string;
    public static GET_COMPONENT_DIRECTION: string;
    public static METHODS: string[];
    public static ADD_RULE: string;
    public static INVOKE_METHOD: string;
    public static BATCH_BEGIN: string;
    public static SCROLL_TO_ELEMENT: string;
    public static UPDATE_COMPONENT_DATA: string;
    public static BATCH_END: string;
    public static WXDOM: string;
    public constructor(param0: WXSDKInstance);
    public callDomMethod(param0: JSONObject, param1: number[]): void;
    public callDomMethod(param0: string, param1: JSONArray, param2: number[]): Object;
    public invokeMethod(param0: string, param1: string, param2: JSONArray): void;
}
