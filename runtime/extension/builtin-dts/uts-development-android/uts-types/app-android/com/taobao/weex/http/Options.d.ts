import Builder from '../../../../com/taobao/weex/http/Options/Builder';
import { Type } from '../../../../com/taobao/weex/http/Options/Type';
import Map from '../../../../java/util/Map';
import JSONObject from '../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../java/lang/Class';
import 1 from '../../../../com/taobao/weex/http/Options/1';
export default class Options {
    public static class: Class<Options>;
    static Builder: typeof Builder;
    static Type: typeof Type;
    public constructor(param0: string, param1: string, param2: Map<any, any>, param3: string, param4: Type, param5: number, param6: boolean, param7: boolean, param8: any);
    public getTimeout(): number;
    public getType(): Type;
    public getTlsConfig(): JSONObject;
    public getMethod(): string;
    public getInputType(): string;
    public getBody(): string;
    public setInputType(param0: string): void;
    public getHeaders(): Map<any, any>;
    public getUrl(): string;
    public getSslVerify(): boolean;
    public isFirstIpv4(): boolean;
    public setTlsConfig(param0: JSONObject): void;
}
