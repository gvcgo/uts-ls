import SerializeFilter from '../../../../com/alibaba/fastjson/serializer/SerializeFilter';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface PropertyPreFilter extends SerializeFilter {
    apply(param0: JSONSerializer, param1: Object, param2: string): boolean;
}
