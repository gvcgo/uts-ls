import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import Type from '../../../../java/lang/reflect/Type';
import Object from '../../../../java/lang/Object';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../java/lang/Class';
export default class CharArrayCodec implements ObjectDeserializer {
    public static class: Class<CharArrayCodec>;
    public constructor();
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
    public static deserialze<T>(param0: DefaultJSONParser): Object;
}
