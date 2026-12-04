import ObjectSerializer from '../../../../com/alibaba/fastjson/serializer/ObjectSerializer';
import Set from '../../../../java/util/Set';
import Class from '../../../../java/lang/Class';
export default interface AutowiredObjectSerializer extends ObjectSerializer {
    getAutowiredFor(): Set<any>;
}
