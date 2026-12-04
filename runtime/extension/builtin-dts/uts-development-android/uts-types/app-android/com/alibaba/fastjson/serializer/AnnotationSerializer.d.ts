import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Type from '../../../../java/lang/reflect/Type';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Class from '../../../../java/lang/Class';
import Object from '../../../../java/lang/Object';
import Method from '../../../../java/lang/reflect/Method';
export default class AnnotationSerializer implements ObjectSerializer {
    public static class: Class<AnnotationSerializer>;
    public static instance: AnnotationSerializer;
    public constructor();
    public write(param0: JSONSerializer, param1: Object, param2: Object, param3: Type, param4: number): void;
}
