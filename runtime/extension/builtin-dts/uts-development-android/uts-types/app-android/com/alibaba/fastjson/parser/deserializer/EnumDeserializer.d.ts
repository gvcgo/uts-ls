import ObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import Enum from '../../../../../java/lang/Enum';
import Type from '../../../../../java/lang/reflect/Type';
import Object from '../../../../../java/lang/Object';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../../java/lang/Class';
export default class EnumDeserializer implements ObjectDeserializer {
    public static class: Class<EnumDeserializer>;
    protected ordinalEnums: Enum<any>[];
    protected enums: Enum<any>[];
    protected enumClass: Class<any>;
    protected enumNameHashCodes: number[];
    public constructor(param0: Class<any>);
    public getEnumByHashCode(param0: number): Enum<any>;
    public valueOf(param0: number): Enum<any>;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
}
