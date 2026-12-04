import Type from '../../../java/lang/reflect/Type';
import Collection from '../../../java/util/Collection';
import Annotation from '../../../java/lang/annotation/Annotation';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Field from '../../../java/lang/reflect/Field';
export default class FieldAttributes {
    public static class: Class<FieldAttributes>;
    public constructor(param0: Field);
    public get(param0: Object): Object;
    public getDeclaringClass(): Class<any>;
    public getAnnotation<T>(param0: Class<any>): Annotation;
    public getName(): string;
    public getAnnotations(): Collection<any>;
    public hasModifier(param0: number): boolean;
    public getDeclaredType(): Type;
    public getDeclaredClass(): Class<any>;
    public isSynthetic(): boolean;
}
