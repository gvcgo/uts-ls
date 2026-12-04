import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import SerializeWriter from '../../../../com/alibaba/fastjson/serializer/SerializeWriter';
import Iterator from '../../../../java/util/Iterator';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import Node from '../../../../org/w3c/dom/Node';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Method from '../../../../java/lang/reflect/Method';
export default class MiscCodec implements ObjectSerializer, ObjectDeserializer {
    public static class: Class<MiscCodec>;
    public static instance: MiscCodec;
    public constructor();
    protected writeIterator(param0: JSONSerializer, param1: SerializeWriter, param2: Iterator<any>): void;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
}
