import LabelFilter from '../../../../com/alibaba/fastjson/serializer/LabelFilter';
import Class from '../../../../java/lang/Class';
export default class Labels {
    public static class: Class<Labels>;
    public constructor();
    public static excludes(param0: string[]): LabelFilter;
    public static includes(param0: string[]): LabelFilter;
}
