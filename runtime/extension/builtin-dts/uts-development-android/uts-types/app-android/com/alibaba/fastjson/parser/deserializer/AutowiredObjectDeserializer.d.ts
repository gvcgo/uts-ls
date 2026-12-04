import ObjectDeserializer from '../../../../../com/alibaba/fastjson/parser/deserializer/ObjectDeserializer';
import Set from '../../../../../java/util/Set';
import Class from '../../../../../java/lang/Class';
export default interface AutowiredObjectDeserializer extends ObjectDeserializer {
    getAutowiredFor(): Set<any>;
}
