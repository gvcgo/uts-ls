import GenericArrayType from '../../java/lang/reflect/GenericArrayType';
import Type from '../../java/lang/reflect/Type';
import TypeImpl from '../../kotlin/reflect/TypeImpl';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class GenericArrayTypeImpl implements GenericArrayType, TypeImpl {
    public static class: Class<GenericArrayTypeImpl>;
    public constructor(param0: Type);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public getTypeName(): string;
    public getGenericComponentType(): Type;
    public hashCode(): number;
}
