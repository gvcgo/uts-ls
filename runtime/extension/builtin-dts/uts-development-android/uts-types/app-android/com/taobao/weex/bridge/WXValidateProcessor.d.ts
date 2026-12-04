import JSONArray from '../../../../com/alibaba/fastjson/JSONArray';
import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import WXModuleValidateResult from '../../../../com/taobao/weex/bridge/WXValidateProcessor/WXModuleValidateResult';
import JSONObject from '../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../java/lang/Class';
import WXComponentValidateResult from '../../../../com/taobao/weex/bridge/WXValidateProcessor/WXComponentValidateResult';
import WXComponent from '../../../../com/taobao/weex/ui/component/WXComponent';
export default interface WXValidateProcessor {
    static WXModuleValidateResult: typeof WXModuleValidateResult;
    static WXComponentValidateResult: typeof WXComponentValidateResult;
    onComponentValidate(param0: WXSDKInstance, param1: string, param2: WXComponent<any>): WXComponentValidateResult;
    onModuleValidate(param0: WXSDKInstance, param1: string, param2: string, param3: JSONArray, param4: JSONObject): WXModuleValidateResult;
    needValidate(param0: string): boolean;
}
