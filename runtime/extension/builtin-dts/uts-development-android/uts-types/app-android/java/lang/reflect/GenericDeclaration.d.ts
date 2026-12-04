import TypeVariable from '../../../java/lang/reflect/TypeVariable';
import Class from '../../../java/lang/Class';
import AnnotatedElement from '../../../java/lang/reflect/AnnotatedElement';
export default interface GenericDeclaration extends AnnotatedElement {
    getTypeParameters(): TypeVariable<any>[];
}
