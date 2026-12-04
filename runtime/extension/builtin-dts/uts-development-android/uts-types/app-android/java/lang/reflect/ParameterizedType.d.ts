import Type from '../../../java/lang/reflect/Type';
import Class from '../../../java/lang/Class';
export default interface ParameterizedType extends Type {
    getOwnerType(): Type;
    getActualTypeArguments(): Type[];
    getRawType(): Type;
}
