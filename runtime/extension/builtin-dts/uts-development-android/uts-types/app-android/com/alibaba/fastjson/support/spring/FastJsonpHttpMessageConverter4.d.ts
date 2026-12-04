import FastJsonHttpMessageConverter from '../../../../../com/alibaba/fastjson/support/spring/FastJsonHttpMessageConverter';
import Type from '../../../../../java/lang/reflect/Type';
import Class from '../../../../../java/lang/Class';
import Object from '../../../../../java/lang/Object';
export default class FastJsonpHttpMessageConverter4 extends FastJsonHttpMessageConverter {
    public static class: Class<FastJsonpHttpMessageConverter4>;
    public constructor();
    public canWrite(param0: Type, param1: Class<any>, param2: org.springframework.http.MediaType): boolean;
    public canRead(param0: Type, param1: Class<any>, param2: org.springframework.http.MediaType): boolean;
    public write(param0: Object, param1: Type, param2: org.springframework.http.MediaType, param3: org.springframework.http.HttpOutputMessage): void;
    protected supports(param0: Class<any>): boolean;
    public read(param0: Type, param1: Class<any>, param2: org.springframework.http.HttpInputMessage): Object;
    protected writeInternal(param0: Object, param1: org.springframework.http.HttpOutputMessage): void;
    protected readInternal(param0: Class<any>, param1: org.springframework.http.HttpInputMessage): Object;
}
