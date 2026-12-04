import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import SerializeWriter from '../../../../com/alibaba/fastjson/serializer/SerializeWriter';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import ContextObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ContextObjectSerializer';
import BeanContext from '../../../../com/alibaba/fastjson/serializer/BeanContext';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class JodaCodec implements ObjectSerializer, ContextObjectSerializer, ObjectDeserializer {
    public static class: Class<JodaCodec>;
    public static instance: JodaCodec;
    public constructor();
    public write(param0: JSONSerializer, param1: Object, param2: BeanContext): void;
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: string, param4: number): Object;
    protected parseDateTime(param0: string, param1: org.joda.time.format.DateTimeFormatter): org.joda.time.LocalDateTime;
    protected parseLocalDate(param0: string, param1: string, param2: org.joda.time.format.DateTimeFormatter): org.joda.time.LocalDate;
    protected parseZonedDateTime(param0: string, param1: org.joda.time.format.DateTimeFormatter): org.joda.time.DateTime;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
}
