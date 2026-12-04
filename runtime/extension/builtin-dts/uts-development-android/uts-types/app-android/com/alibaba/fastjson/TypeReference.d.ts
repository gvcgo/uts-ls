import ParameterizedType from '../../../java/lang/reflect/ParameterizedType';
import Type from '../../../java/lang/reflect/Type';
import ParameterizedTypeImpl from '../../../com/alibaba/fastjson/util/ParameterizedTypeImpl';
import Class from '../../../java/lang/Class';
import ConcurrentMap from '../../../java/util/concurrent/ConcurrentMap';
export default class TypeReference<T> {
    public static class: Class<TypeReference<any>>;
    protected type: Type;
    public static classTypeCache: ConcurrentMap<any, any>;
    public static LIST_STRING: Type;
    protected constructor();
    protected constructor(param0: Type[]);
    public getType(): Type;
    public static intern(param0: ParameterizedTypeImpl): Type;
}
