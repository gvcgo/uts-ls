import JSONArray from '../../../../com/alibaba/fastjson/JSONArray';
import Type from '../../../../java/lang/reflect/Type';
import Invoker from '../../../../com/taobao/weex/bridge/Invoker';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class NativeInvokeHelper {
    public static class: Class<NativeInvokeHelper>;
    public constructor(param0: string);
    protected prepareArguments(param0: Type[], param1: JSONArray): Object[];
    public invoke(param0: Object, param1: Invoker, param2: JSONArray): Object;
}
