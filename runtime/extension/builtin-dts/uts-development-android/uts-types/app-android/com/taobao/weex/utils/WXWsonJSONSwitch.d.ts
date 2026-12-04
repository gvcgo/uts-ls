import WXJSObject from '../../../../com/taobao/weex/bridge/WXJSObject';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class WXWsonJSONSwitch {
    public static class: Class<WXWsonJSONSwitch>;
    public static USE_WSON: boolean;
    public static WSON_OFF: string;
    public constructor();
    public static fromObjectToJSONString(param0: WXJSObject): string;
    public static toWsonOrJsonWXJSObject(param0: Object): WXJSObject;
    public static parseWsonOrJSON(param0: number[]): Object;
    public static convertWXJSObjectDataToJSON(param0: WXJSObject): Object;
    public static convertJSONToWsonIfUseWson(param0: number[]): number[];
}
