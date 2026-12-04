import ObjectDeserializer from '../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../java/lang/Object';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../java/lang/Class';
import ByteBufferBean from '../../../../com/alibaba/fastjson/serializer/ByteBufferCodec/ByteBufferBean';
export default class ByteBufferCodec implements ObjectSerializer, ObjectDeserializer {
    public static class: Class<ByteBufferCodec>;
    public static instance: ByteBufferCodec;
    static ByteBufferBean: typeof ByteBufferBean;
    public constructor();
    public deserialze<T>(param0: DefaultJSONParser, param1: Type, param2: Object): Object;
    public getFastMatchToken(): number;
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
}
