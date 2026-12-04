import SerializeFilter from '../../../../com/alibaba/fastjson/serializer/SerializeFilter';
import ThreadLocal from '../../../../java/lang/ThreadLocal';
import Character from '../../../../java/lang/Character';
import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AfterFilter implements SerializeFilter {
    public static class: Class<AfterFilter>;
    public constructor();
    public writeAfter(param0: Object): void;
    public writeAfter(param0: JSONSerializer, param1: Object, param2: string): string;
    protected writeKeyValue(param0: string, param1: Object): void;
}
