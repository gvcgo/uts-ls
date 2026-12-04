import JSONArray from '../../../../../com/alibaba/fastjson/JSONArray';
import IExecutable from '../../../../../com/taobao/weex/ui/action/IExecutable';
import Class from '../../../../../java/lang/Class';
export default class ActionInvokeMethod implements IExecutable {
    public static class: Class<ActionInvokeMethod>;
    public constructor(param0: string, param1: string, param2: string, param3: JSONArray);
    public executeAction(): void;
}
