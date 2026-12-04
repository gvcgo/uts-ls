import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import SerializeFilterable from '../../../../com/alibaba/fastjson/serializer/SerializeFilterable';
import Type from '../../../../java/lang/reflect/Type';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class MapSerializer extends SerializeFilterable implements ObjectSerializer {
    public static class: Class<MapSerializer>;
    public static instance: MapSerializer;
    public constructor();
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number, param5: boolean): void;
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
}
