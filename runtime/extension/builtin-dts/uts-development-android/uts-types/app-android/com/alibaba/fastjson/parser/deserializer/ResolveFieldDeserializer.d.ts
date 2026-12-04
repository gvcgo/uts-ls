import FieldDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/FieldDeserializer';
import Collection from '../../../../../java/util/Collection';
import DefaultJSONParser from '../../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import List from '../../../../../java/util/List';
import Type from '../../../../../java/lang/reflect/Type';
import Map from '../../../../../java/util/Map';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class ResolveFieldDeserializer extends FieldDeserializer {
    public static class: Class<ResolveFieldDeserializer>;
    public constructor(param0: Map<any, any>, param1: Object);
    public constructor(param0: DefaultJSONParser, param1: List<any>, param2: number);
    public constructor(param0: Collection<any>);
    public setValue(param0: Object, param1: boolean): void;
    public setValue(param0: Object, param1: Object): void;
    public parseField(param0: DefaultJSONParser, param1: Object, param2: Type, param3: Map<any, any>): void;
    public setValue(param0: Object, param1: number): void;
    public setValue(param0: Object, param1: number): void;
    public setValue(param0: Object, param1: string): void;
}
