import Type from '../../../../java/lang/reflect/Type';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface ObjectSerializer {
    write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
}
