import WildcardType from '../../java/lang/reflect/WildcardType';
import Companion from '../../kotlin/reflect/WildcardTypeImpl/Companion';
import Type from '../../java/lang/reflect/Type';
import TypeImpl from '../../kotlin/reflect/TypeImpl';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class WildcardTypeImpl implements WildcardType, TypeImpl {
    public static class: Class<WildcardTypeImpl>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: Type | undefined, param1: Type | undefined);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public getTypeName(): string;
    public getUpperBounds(): Type[];
    public getLowerBounds(): Type[];
    public hashCode(): number;
}
