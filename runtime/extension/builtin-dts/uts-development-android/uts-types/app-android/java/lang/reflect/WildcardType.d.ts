import Type from '../../../java/lang/reflect/Type';
import Class from '../../../java/lang/Class';
export default interface WildcardType extends Type {
    getUpperBounds(): Type[];
    getLowerBounds(): Type[];
}
