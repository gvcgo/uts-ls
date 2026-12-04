import List from '../../java/util/List';
import ParameterizedType from '../../java/lang/reflect/ParameterizedType';
import Type from '../../java/lang/reflect/Type';
import TypeImpl from '../../kotlin/reflect/TypeImpl';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ParameterizedTypeImpl implements ParameterizedType, TypeImpl {
    public static class: Class<ParameterizedTypeImpl>;
    public constructor(param0: Class<any>, param1: Type | undefined, param2: List<any>);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public getTypeName(): string;
    public getOwnerType(): Type | undefined;
    public getActualTypeArguments(): Type[];
    public getRawType(): Type;
    public hashCode(): number;
}
