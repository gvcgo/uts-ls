import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import FastJsonContainer from '../../../../../com/alibaba/fastjson/support/spring/FastJsonContainer';
export default class FastJsonViewResponseBodyAdvice implements org.springframework.web.servlet.mvc.method.annotation.ResponseBodyAdvice {
    public static class: Class<FastJsonViewResponseBodyAdvice>;
    public constructor();
    public supports(param0: org.springframework.core.MethodParameter, param1: Class<any>): boolean;
    public beforeBodyWrite(param0: Object, param1: org.springframework.core.MethodParameter, param2: org.springframework.http.MediaType, param3: Class<any>, param4: org.springframework.http.server.ServerHttpRequest, param5: org.springframework.http.server.ServerHttpResponse): FastJsonContainer;
    protected beforeBodyWriteInternal(param0: FastJsonContainer, param1: org.springframework.http.MediaType, param2: org.springframework.core.MethodParameter, param3: org.springframework.http.server.ServerHttpRequest, param4: org.springframework.http.server.ServerHttpResponse): void;
    public beforeBodyWrite(param0: Object, param1: org.springframework.core.MethodParameter, param2: org.springframework.http.MediaType, param3: Class<any>, param4: org.springframework.http.server.ServerHttpRequest, param5: org.springframework.http.server.ServerHttpResponse): Object;
}
