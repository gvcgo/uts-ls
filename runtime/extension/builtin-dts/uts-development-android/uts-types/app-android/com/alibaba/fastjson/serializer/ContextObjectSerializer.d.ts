import BeanContext from '../../../../com/alibaba/fastjson/serializer/BeanContext';
import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface ContextObjectSerializer extends ObjectSerializer {
    write(param0: JSONSerializer, param1: Object, param2: BeanContext): void;
}
