import BeanContext from '../../../../com/alibaba/fastjson/serializer/BeanContext';
import SerializeFilter from '../../../../com/alibaba/fastjson/serializer/SerializeFilter';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface ContextValueFilter extends SerializeFilter {
    process(param0: BeanContext, param1: Object, param2: string, param3: Object): Object;
}
