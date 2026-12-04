import TypeToken from '../../../../../com/google/gson/reflect/TypeToken';
import ConstructorConstructor from '../../../../../com/google/gson/internal/ConstructorConstructor';
import Gson from '../../../../../com/google/gson/Gson';
import Class from '../../../../../java/lang/Class';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
export default class CollectionTypeAdapterFactory implements TypeAdapterFactory {
    public static class: Class<CollectionTypeAdapterFactory>;
    public constructor(param0: ConstructorConstructor);
    public create<T>(param0: Gson, param1: TypeToken<any>): TypeAdapter<any>;
}
