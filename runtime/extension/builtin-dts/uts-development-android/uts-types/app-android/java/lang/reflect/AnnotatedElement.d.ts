import Annotation from '../../../java/lang/annotation/Annotation';
import Class from '../../../java/lang/Class';
export default interface AnnotatedElement {
    isAnnotationPresent(param0: Class<any>): boolean;
    getDeclaredAnnotation<T>(param0: Class<any>): Annotation;
    getDeclaredAnnotations(): Annotation[];
    getDeclaredAnnotationsByType<T>(param0: Class<any>): Annotation[];
    getAnnotation<T>(param0: Class<any>): Annotation;
    getAnnotationsByType<T>(param0: Class<any>): Annotation[];
    getAnnotations(): Annotation[];
}
