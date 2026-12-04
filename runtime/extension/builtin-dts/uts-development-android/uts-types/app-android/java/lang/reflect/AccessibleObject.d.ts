import Annotation from '../../../java/lang/annotation/Annotation';
import Class from '../../../java/lang/Class';
import AnnotatedElement from '../../../java/lang/reflect/AnnotatedElement';
export default class AccessibleObject implements AnnotatedElement {
    public static class: Class<AccessibleObject>;
    protected constructor();
    public isAnnotationPresent(param0: Class<any>): boolean;
    public getDeclaredAnnotation<T>(param0: Class<any>): Annotation;
    public getDeclaredAnnotations(): Annotation[];
    public getDeclaredAnnotationsByType<T>(param0: Class<any>): Annotation[];
    public getAnnotation<T>(param0: Class<any>): Annotation;
    public getAnnotationsByType<T>(param0: Class<any>): Annotation[];
    public isAccessible(): boolean;
    public getAnnotations(): Annotation[];
    public setAccessible(param0: boolean): void;
    public static setAccessible(param0: AccessibleObject[], param1: boolean): void;
}
