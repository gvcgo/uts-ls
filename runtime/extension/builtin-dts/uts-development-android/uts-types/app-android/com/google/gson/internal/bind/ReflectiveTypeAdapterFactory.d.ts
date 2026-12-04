import JsonAdapterAnnotationTypeAdapterFactory from '../../../../../com/google/gson/internal/bind/JsonAdapterAnnotationTypeAdapterFactory';
import TypeToken from '../../../../../com/google/gson/reflect/TypeToken';
import ConstructorConstructor from '../../../../../com/google/gson/internal/ConstructorConstructor';
import Field from '../../../../../java/lang/reflect/Field';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
import List from '../../../../../java/util/List';
import Adapter from '../../../../../com/google/gson/internal/bind/ReflectiveTypeAdapterFactory/Adapter';
import FieldNamingStrategy from '../../../../../com/google/gson/FieldNamingStrategy';
import Excluder from '../../../../../com/google/gson/internal/Excluder';
import Gson from '../../../../../com/google/gson/Gson';
import Map from '../../../../../java/util/Map';
import BoundField from '../../../../../com/google/gson/internal/bind/ReflectiveTypeAdapterFactory/BoundField';
import Class from '../../../../../java/lang/Class';
import ReflectionAccessor from '../../../../../com/google/gson/internal/reflect/ReflectionAccessor';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
export default class ReflectiveTypeAdapterFactory implements TypeAdapterFactory {
    public static class: Class<ReflectiveTypeAdapterFactory>;
    static Adapter: typeof Adapter;
    public constructor(param0: ConstructorConstructor, param1: FieldNamingStrategy, param2: Excluder, param3: JsonAdapterAnnotationTypeAdapterFactory);
    public excludeField(param0: Field, param1: boolean): boolean;
    public create<T>(param0: Gson, param1: TypeToken<any>): TypeAdapter<any>;
    public static excludeField(param0: Field, param1: boolean, param2: Excluder): boolean;
}
