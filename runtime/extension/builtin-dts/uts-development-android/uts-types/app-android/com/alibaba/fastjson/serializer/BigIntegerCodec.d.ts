import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import BigInteger from '../../../../java/math/BigInteger';
import Object from '../../../../java/lang/Object';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../java/lang/Class';
export default class BigIntegerCodec implements ObjectSerializer, ObjectDeserializer {
    public static class: Class<BigIntegerCodec>;
    public static instance: BigIntegerCodec;
    public constructor();
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
    public static deserialze<T>(param0: DefaultJSONParser): Object;
}
