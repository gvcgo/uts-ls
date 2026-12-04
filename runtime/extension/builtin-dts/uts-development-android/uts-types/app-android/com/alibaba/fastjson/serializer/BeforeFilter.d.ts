import SerializeFilter from '../../../../com/alibaba/fastjson/serializer/SerializeFilter';
import ThreadLocal from '../../../../java/lang/ThreadLocal';
import Character from '../../../../java/lang/Character';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class BeforeFilter implements SerializeFilter {
    public static class: Class<BeforeFilter>;
    public constructor();
    public writeBefore(param0: JSONSerializer, param1: Object, param2: string): string;
    public writeBefore(param0: Object): void;
    protected writeKeyValue(param0: string, param1: Object): void;
}
