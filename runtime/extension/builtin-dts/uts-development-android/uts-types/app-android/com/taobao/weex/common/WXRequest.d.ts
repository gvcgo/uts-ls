import Map from '../../../../java/util/Map';
import JSONObject from '../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../java/lang/Class';
export default class WXRequest {
    public static class: Class<WXRequest>;
    public body: string;
    public sslVerify: boolean;
    public isFirstIpv4: boolean;
    public method: string;
    public tls: JSONObject;
    public url: string;
    public paramMap: Map<any, any>;
    public inputType: string;
    public timeoutMs: number;
    public instanceId: string;
    public static DEFAULT_TIMEOUT_MS: number;
    public constructor();
}
