import List from '../../../../java/util/List';
import Map from '../../../../java/util/Map';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import JSONObject from '../../../../com/alibaba/fastjson/JSONObject';
export default class WXJsonUtils {
    public static class: Class<WXJsonUtils>;
    public constructor();
    public static fromObjectToJSONString(param0: Object): string;
    public static fromObjectToJSONString(param0: Object, param1: boolean): string;
    public static getList<T>(param0: string, param1: Class<any>): List<any>;
    public static putAll(param0: Map<any, any>, param1: JSONObject): void;
}
