import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import SerializeWriter from '../../../../com/alibaba/fastjson/serializer/SerializeWriter';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import Class from '../../../../java/lang/Class';
import Object from '../../../../java/lang/Object';
export default class AwtCodec implements ObjectSerializer, ObjectDeserializer {
    public static class: Class<AwtCodec>;
    public static instance: AwtCodec;
    public constructor();
    protected parsePoint(param0: DefaultJSONParser, param1: Object): java.awt.Point;
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    protected parseColor(param0: DefaultJSONParser): java.awt.Color;
    protected parseRectangle(param0: DefaultJSONParser): java.awt.Rectangle;
    protected parseFont(param0: DefaultJSONParser): java.awt.Font;
    public getFastMatchToken(): number;
    protected writeClassName(param0: SerializeWriter, param1: Class<any>, param2: string): string;
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
    public static support(param0: Class<any>): boolean;
}
