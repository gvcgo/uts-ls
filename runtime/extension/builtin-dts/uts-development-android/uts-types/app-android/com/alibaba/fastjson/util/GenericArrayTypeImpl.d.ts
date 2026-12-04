import GenericArrayType from '../../../../java/lang/reflect/GenericArrayType';
import Type from '../../../../java/lang/reflect/Type';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class GenericArrayTypeImpl implements GenericArrayType {
    public static class: Class<GenericArrayTypeImpl>;
    public static $assertionsDisabled: boolean;
    public constructor(param0: Type);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getGenericComponentType(): Type;
    public hashCode(): number;
}
