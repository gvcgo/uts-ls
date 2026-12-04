import Type from '../../../java/lang/reflect/Type';
import Annotation from '../../../java/lang/annotation/Annotation';
import Executable from '../../../java/lang/reflect/Executable';
import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
import AnnotatedElement from '../../../java/lang/reflect/AnnotatedElement';
export default class Parameter implements AnnotatedElement {
    public static class: Class<Parameter>;
    public constructor();
    public toString(): string;
    public getDeclaredAnnotation<T>(param0: Class<any>): Annotation;
    public equals(param0: Object): boolean;
    public getName(): string;
    public getModifiers(): number;
    public isSynthetic(): boolean;
    public isVarArgs(): boolean;
    public getDeclaredAnnotations(): Annotation[];
    public getDeclaredAnnotationsByType<T>(param0: Class<any>): Annotation[];
    public getAnnotation<T>(param0: Class<any>): Annotation;
    public getAnnotationsByType<T>(param0: Class<any>): Annotation[];
    public isNamePresent(): boolean;
    public getParameterizedType(): Type;
    public getAnnotations(): Annotation[];
    public getDeclaringExecutable(): Executable;
    public isImplicit(): boolean;
    public hashCode(): number;
    public getType(): Class<any>;
}
