import SerializeFilter from '../../../../com/alibaba/fastjson/serializer/SerializeFilter';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface PropertyFilter extends SerializeFilter {
    apply(param0: Object, param1: string, param2: Object): boolean;
}
