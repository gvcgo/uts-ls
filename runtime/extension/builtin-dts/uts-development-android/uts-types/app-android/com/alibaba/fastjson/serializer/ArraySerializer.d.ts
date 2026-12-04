import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Class from '../../../../java/lang/Class';
import Object from '../../../../java/lang/Object';
export default class ArraySerializer implements ObjectSerializer {
    public static class: Class<ArraySerializer>;
    public constructor(param0: Class<any>, param1: ObjectSerializer);
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
}
