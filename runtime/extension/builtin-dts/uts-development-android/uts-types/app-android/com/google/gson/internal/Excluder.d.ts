import Cloneable from '../../../../java/lang/Cloneable';
import TypeToken from '../../../../com/google/gson/reflect/TypeToken';
import Field from '../../../../java/lang/reflect/Field';
import TypeAdapter from '../../../../com/google/gson/TypeAdapter';
import List from '../../../../java/util/List';
import Since from '../../../../com/google/gson/annotations/Since';
import Gson from '../../../../com/google/gson/Gson';
import Class from '../../../../java/lang/Class';
import Object from '../../../../java/lang/Object';
import ExclusionStrategy from '../../../../com/google/gson/ExclusionStrategy';
import Until from '../../../../com/google/gson/annotations/Until';
import TypeAdapterFactory from '../../../../com/google/gson/TypeAdapterFactory';
export default class Excluder implements TypeAdapterFactory, Cloneable {
    public static class: Class<Excluder>;
    public static DEFAULT: Excluder;
    public constructor();
    public disableInnerClassSerialization(): Excluder;
    public withExclusionStrategy(param0: ExclusionStrategy, param1: boolean, param2: boolean): Excluder;
    public excludeFieldsWithoutExposeAnnotation(): Excluder;
    public withModifiers(param0: number[]): Excluder;
    protected clone(): Object;
    public withVersion(param0: number): Excluder;
    public excludeField(param0: Field, param1: boolean): boolean;
    public excludeClass(param0: Class<any>, param1: boolean): boolean;
    protected clone(): Excluder;
    public create<T>(param0: Gson, param1: TypeToken<any>): TypeAdapter<any>;
}
