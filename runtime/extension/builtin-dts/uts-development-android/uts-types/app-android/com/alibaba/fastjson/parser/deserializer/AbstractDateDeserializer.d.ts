import ObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import Type from '../../../../../java/lang/reflect/Type';
import Object from '../../../../../java/lang/Object';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../../java/lang/Class';
import ContextObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ContextObjectDeserializer';
export default class AbstractDateDeserializer extends ContextObjectDeserializer implements ObjectDeserializer {
    public static class: Class<AbstractDateDeserializer>;
    public constructor();
    protected cast<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: Object): Object;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object, param3: string, param4: number): Object;
}
