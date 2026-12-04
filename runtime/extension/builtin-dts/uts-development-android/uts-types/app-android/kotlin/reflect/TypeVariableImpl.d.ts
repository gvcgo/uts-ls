import GenericDeclaration from '../../java/lang/reflect/GenericDeclaration';
import KTypeParameter from '../../kotlin/reflect/KTypeParameter';
import TypeVariable from '../../java/lang/reflect/TypeVariable';
import Type from '../../java/lang/reflect/Type';
import TypeImpl from '../../kotlin/reflect/TypeImpl';
import Annotation from '../../java/lang/annotation/Annotation';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class TypeVariableImpl implements TypeVariable, TypeImpl {
    public static class: Class<TypeVariableImpl>;
    public constructor(param0: KTypeParameter);
    public toString(): string;
    public getDeclaredAnnotations(): Annotation[];
    public getGenericDeclaration(): GenericDeclaration;
    public equals(param0: Object | undefined): boolean;
    public getTypeName(): string;
    public getAnnotation<T>(param0: Class<any>): Annotation | undefined;
    public getName(): string;
    public getBounds(): Type[];
    public getAnnotations(): Annotation[];
    public hashCode(): number;
}
