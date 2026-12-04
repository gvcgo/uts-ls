import Type from '../../../java/lang/reflect/Type';
import Class from '../../../java/lang/Class';
export default interface GenericArrayType extends Type {
    getGenericComponentType(): Type;
}
