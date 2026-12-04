import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import AbstractDateDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/AbstractDateDeserializer';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../java/lang/Object';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../java/lang/Class';
export default class DateCodec extends AbstractDateDeserializer implements ObjectSerializer, ObjectDeserializer {
    public static class: Class<DateCodec>;
    public static instance: DateCodec;
    public constructor();
    public cast<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: Object): Object;
    public getFastMatchToken(): number;
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
}
