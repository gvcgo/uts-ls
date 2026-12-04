import URL from '../../java/net/URL';
import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
import AnnotatedElement from '../../java/lang/reflect/AnnotatedElement';
export default class Package implements AnnotatedElement {
    public static class: Class<Package>;
    public constructor();
    public isAnnotationPresent(param0: Class<any>): boolean;
    public toString(): string;
    public getDeclaredAnnotation<A>(param0: Class<any>): Annotation;
    public getSpecificationTitle(): string;
    public getImplementationVendor(): string;
    public getName(): string;
    public getImplementationTitle(): string;
    public getSpecificationVersion(): string;
    public getDeclaredAnnotations(): Annotation[];
    public getSpecificationVendor(): string;
    public isSealed(param0: URL): boolean;
    public getDeclaredAnnotationsByType<A>(param0: Class<any>): Annotation[];
    public getAnnotation<A>(param0: Class<any>): Annotation;
    public getAnnotationsByType<A>(param0: Class<any>): Annotation[];
    public isSealed(): boolean;
    public getImplementationVersion(): string;
    public getAnnotations(): Annotation[];
    public isCompatibleWith(param0: string): boolean;
    public hashCode(): number;
    public static getPackages(): Package[];
    public static getPackage(param0: string): Package;
}
