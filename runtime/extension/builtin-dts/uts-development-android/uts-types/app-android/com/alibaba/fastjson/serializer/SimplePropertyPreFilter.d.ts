import JSONSerializer from '../../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Set from '../../../../java/util/Set';
import Class from '../../../../java/lang/Class';
import Object from '../../../../java/lang/Object';
import PropertyPreFilter from '../../../../com/alibaba/fastjson/serializer/PropertyPreFilter';
export default class SimplePropertyPreFilter implements PropertyPreFilter {
    public static class: Class<SimplePropertyPreFilter>;
    public constructor(param0: Class<any>, param1: string[]);
    public constructor(param0: string[]);
    public setMaxLevel(param0: number): void;
    public getMaxLevel(): number;
    public getClazz(): Class<any>;
    public getIncludes(): Set<any>;
    public getExcludes(): Set<any>;
    public apply(param0: JSONSerializer, param1: Object, param2: string): boolean;
}
