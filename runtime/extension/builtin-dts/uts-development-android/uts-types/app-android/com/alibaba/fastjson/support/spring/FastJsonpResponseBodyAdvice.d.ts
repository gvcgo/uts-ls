import MappingFastJsonValue from '../../../../../com/alibaba/fastjson/support/spring/MappingFastJsonValue';
import Class from '../../../../../java/lang/Class';
import Object from '../../../../../java/lang/Object';
import Pattern from '../../../../../java/util/regex/Pattern';
export default class FastJsonpResponseBodyAdvice implements org.springframework.web.servlet.mvc.method.annotation.ResponseBodyAdvice {
    public static class: Class<FastJsonpResponseBodyAdvice>;
    public static DEFAULT_JSONP_QUERY_PARAM_NAMES: string[];
    public constructor();
    public constructor(param0: string[]);
    protected getContentType(param0: org.springframework.http.MediaType, param1: org.springframework.http.server.ServerHttpRequest, param2: org.springframework.http.server.ServerHttpResponse): org.springframework.http.MediaType;
    public beforeBodyWriteInternal(param0: MappingFastJsonValue, param1: org.springframework.http.MediaType, param2: org.springframework.core.MethodParameter, param3: org.springframework.http.server.ServerHttpRequest, param4: org.springframework.http.server.ServerHttpResponse): void;
    public supports(param0: org.springframework.core.MethodParameter, param1: Class<any>): boolean;
    protected isValidJsonpQueryParam(param0: string): boolean;
    public beforeBodyWrite(param0: Object, param1: org.springframework.core.MethodParameter, param2: org.springframework.http.MediaType, param3: Class<any>, param4: org.springframework.http.server.ServerHttpRequest, param5: org.springframework.http.server.ServerHttpResponse): Object;
    protected getOrCreateContainer(param0: Object): MappingFastJsonValue;
}
