import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import SerializeConfig from '../../../../com/alibaba/fastjson/serializer/SerializeConfig';
export default class JSONSerializerMap extends SerializeConfig {
    public static class: Class<JSONSerializerMap>;
    public constructor();
    public put(param0: Object, param1: Object): boolean;
    public put(param0: Type, param1: ObjectSerializer): boolean;
}
