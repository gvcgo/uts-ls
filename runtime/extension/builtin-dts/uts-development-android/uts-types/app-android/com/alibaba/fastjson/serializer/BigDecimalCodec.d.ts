import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import BigDecimal from '../../../../java/math/BigDecimal';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../java/lang/Object';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../java/lang/Class';
export default class BigDecimalCodec implements ObjectSerializer, ObjectDeserializer {
    public static class: Class<BigDecimalCodec>;
    public static instance: BigDecimalCodec;
    public static LOW: BigDecimal;
    public static HIGH: BigDecimal;
    public constructor();
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
    public static deserialze<T>(param0: DefaultJSONParser): Object;
}
