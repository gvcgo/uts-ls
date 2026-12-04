import Options from '../../../../../com/taobao/weex/http/Options';
import { Type } from '../../../../../com/taobao/weex/http/Options/Type';
import Map from '../../../../../java/util/Map';
import JSONObject from '../../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setAndroidTlsConfig(param0: JSONObject): Builder;
    public setType(param0: Type): Builder;
    public setTimeout(param0: number): Builder;
    public setUrl(param0: string): Builder;
    public putHeader(param0: string, param1: string): Builder;
    public setMethod(param0: string): Builder;
    public setInputTypes(param0: string): Builder;
    public setType(param0: string): Builder;
    public createOptions(): Options;
    public setFirstIpv4(param0: boolean): Builder;
    public setSslVerify(param0: boolean): Builder;
    public setBody(param0: string): Builder;
}
