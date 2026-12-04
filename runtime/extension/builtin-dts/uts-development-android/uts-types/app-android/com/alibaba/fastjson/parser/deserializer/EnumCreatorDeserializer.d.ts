import ObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import Type from '../../../../../java/lang/reflect/Type';
import Class from '../../../../../java/lang/Class';
import Object from '../../../../../java/lang/Object';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Method from '../../../../../java/lang/reflect/Method';
export default class EnumCreatorDeserializer implements ObjectDeserializer {
    public static class: Class<EnumCreatorDeserializer>;
    public constructor(param0: Method);
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
}
