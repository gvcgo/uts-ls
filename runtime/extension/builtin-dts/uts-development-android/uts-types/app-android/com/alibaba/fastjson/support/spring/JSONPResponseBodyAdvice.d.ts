import JSONPObject from '../../../../../com/alibaba/fastjson/JSONPObject';
import Class from '../../../../../java/lang/Class';
import Object from '../../../../../java/lang/Object';
export default class JSONPResponseBodyAdvice implements org.springframework.web.servlet.mvc.method.annotation.ResponseBodyAdvice {
    public static class: Class<JSONPResponseBodyAdvice>;
    public logger: org.apache.commons.logging.Log;
    public constructor();
    protected getContentType(param0: org.springframework.http.MediaType, param1: org.springframework.http.server.ServerHttpRequest, param2: org.springframework.http.server.ServerHttpResponse): org.springframework.http.MediaType;
    public supports(param0: org.springframework.core.MethodParameter, param1: Class<any>): boolean;
    public beforeBodyWriteInternal(param0: JSONPObject, param1: org.springframework.http.MediaType, param2: org.springframework.core.MethodParameter, param3: org.springframework.http.server.ServerHttpRequest, param4: org.springframework.http.server.ServerHttpResponse): void;
    public beforeBodyWrite(param0: Object, param1: org.springframework.core.MethodParameter, param2: org.springframework.http.MediaType, param3: Class<any>, param4: org.springframework.http.server.ServerHttpRequest, param5: org.springframework.http.server.ServerHttpResponse): Object;
}
