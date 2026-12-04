import SerializeFilter from '../../../../com/alibaba/fastjson/serializer/SerializeFilter';
import Class from '../../../../java/lang/Class';
export default interface LabelFilter extends SerializeFilter {
    apply(param0: string): boolean;
}
