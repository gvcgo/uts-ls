import ObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import FieldDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/FieldDeserializer';
import Type from '../../../../../java/lang/reflect/Type';
import FieldInfo from '../../../../../com/alibaba/fastjson/util/FieldInfo';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Object from '../../../../../java/lang/Object';
import ParserConfig from '../../../../../com/alibaba/fastjson/parser/ParserConfig';
export default class DefaultFieldDeserializer extends FieldDeserializer {
    public static class: Class<DefaultFieldDeserializer>;
    protected customDeserilizer: boolean;
    protected fieldValueDeserilizer: ObjectDeserializer;
    public constructor(param0: ParserConfig, param1: Class<any>, param2: FieldInfo);
    public getFieldValueDeserilizer(param0: ParserConfig): ObjectDeserializer;
    public getFastMatchToken(): number;
    public parseField(param0: DefaultJSONParser, param1: Object, param2: Type, param3: Map<any, any>): void;
    public parseFieldUnwrapped(param0: DefaultJSONParser, param1: Object, param2: Type, param3: Map<any, any>): void;
}
