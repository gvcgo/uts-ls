import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import JSONObject from '../../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../../java/lang/Class';
import BasicGraphicAction from '../../../../../com/taobao/weex/ui/action/BasicGraphicAction';
export default class UpdateComponentDataAction extends BasicGraphicAction {
    public static class: Class<UpdateComponentDataAction>;
    public constructor(param0: WXSDKInstance, param1: string, param2: JSONObject, param3: string);
    public executeAction(): void;
}
