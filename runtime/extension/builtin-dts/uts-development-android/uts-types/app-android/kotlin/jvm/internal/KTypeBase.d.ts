import KType from '../../../kotlin/reflect/KType';
import Type from '../../../java/lang/reflect/Type';
import Class from '../../../java/lang/Class';
export default interface KTypeBase extends KType {
    getJavaType(): Type | undefined;
}
