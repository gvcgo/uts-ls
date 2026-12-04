import GenericDeclaration from '../../../java/lang/reflect/GenericDeclaration';
import Type from '../../../java/lang/reflect/Type';
import Class from '../../../java/lang/Class';
export default interface TypeVariable<D> extends Type {
    getGenericDeclaration(): GenericDeclaration;
    getName(): string;
    getBounds(): Type[];
}
