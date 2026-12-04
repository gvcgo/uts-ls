import Type from '../../java/lang/reflect/Type';
import Class from '../../java/lang/Class';
export default interface TypeImpl extends Type {
    getTypeName(): string;
}
