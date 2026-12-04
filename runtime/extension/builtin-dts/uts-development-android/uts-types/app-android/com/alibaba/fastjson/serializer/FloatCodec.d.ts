import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import DecimalFormat from '../../../../java/text/DecimalFormat';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import NumberFormat from '../../../../java/text/NumberFormat';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class FloatCodec implements ObjectSerializer, ObjectDeserializer {
    public static class: Class<FloatCodec>;
    public static instance: FloatCodec;
    public constructor();
    public constructor(param0: DecimalFormat);
    public constructor(param0: string);
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
    public static deserialze<T>(param0: DefaultJSONParser): Object;
}
