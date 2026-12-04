import ObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import Type from '../../../../../java/lang/reflect/Type';
import Object from '../../../../../java/lang/Object';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../../java/lang/Class';
export default class PropertyProcessableDeserializer implements ObjectDeserializer {
    public static class: Class<PropertyProcessableDeserializer>;
    public type: Class<any>;
    public constructor(param0: Class<any>);
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
}
