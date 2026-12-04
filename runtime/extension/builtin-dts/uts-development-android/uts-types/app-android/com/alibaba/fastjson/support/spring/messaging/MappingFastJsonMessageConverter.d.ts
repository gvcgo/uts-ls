import FastJsonConfig from '../../../../../../com/alibaba/fastjson/support/config/FastJsonConfig';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
export default class MappingFastJsonMessageConverter extends org.springframework.messaging.converter.AbstractMessageConverter {
    public static class: Class<MappingFastJsonMessageConverter>;
    public constructor();
    protected canConvertTo(param0: Object, param1: org.springframework.messaging.MessageHeaders): boolean;
    protected convertFromInternal(param0: org.springframework.messaging.Message, param1: Class<any>, param2: Object): Object;
    public setFastJsonConfig(param0: FastJsonConfig): void;
    public getFastJsonConfig(): FastJsonConfig;
    protected supports(param0: Class<any>): boolean;
    protected canConvertFrom(param0: org.springframework.messaging.Message, param1: Class<any>): boolean;
    protected convertToInternal(param0: Object, param1: org.springframework.messaging.MessageHeaders, param2: Object): Object;
}
