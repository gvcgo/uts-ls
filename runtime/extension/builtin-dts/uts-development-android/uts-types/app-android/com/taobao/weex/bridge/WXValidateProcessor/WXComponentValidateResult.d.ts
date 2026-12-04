import JSONObject from '../../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../../java/lang/Class';
export default class WXComponentValidateResult {
    public static class: Class<WXComponentValidateResult>;
    public replacedComponent: string;
    public isSuccess: boolean;
    public validateInfo: JSONObject;
    public constructor();
}
