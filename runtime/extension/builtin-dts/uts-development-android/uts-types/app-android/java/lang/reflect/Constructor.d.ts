import TypeVariable from '../../../java/lang/reflect/TypeVariable';
import Type from '../../../java/lang/reflect/Type';
import Annotation from '../../../java/lang/annotation/Annotation';
import Executable from '../../../java/lang/reflect/Executable';
import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
export default class Constructor<T> extends Executable {
    public static class: Class<Constructor<any>>;
    public getTypeParameters(): TypeVariable<any>[];
    public getExceptionTypes(): Class<any>[];
    public getGenericExceptionTypes(): Type[];
    public toString(): string;
    public equals(param0: Object): boolean;
    public getGenericParameterTypes(): Type[];
    public getName(): string;
    public newInstance(param0: Object[]): Object;
    public getModifiers(): number;
    public isVarArgs(): boolean;
    public isSynthetic(): boolean;
    public getParameterAnnotations(): Annotation[][];
    public getParameterTypes(): Class<any>[];
    public getDeclaredAnnotations(): Annotation[];
    public getParameterCount(): number;
    public getDeclaringClass(): Class<any>;
    public getAnnotation<T>(param0: Class<any>): Annotation;
    public toGenericString(): string;
    public hashCode(): number;
}
