import ObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import Type from '../../../../../java/lang/reflect/Type';
import Object from '../../../../../java/lang/Object';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../../java/lang/Class';
export default class ContextObjectDeserializer implements ObjectDeserializer {
    public static class: Class<ContextObjectDeserializer>;
    public constructor();
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: string, param4: number): Object;
}
