import TypeToken from '../../../../../com/google/gson/reflect/TypeToken';
import Gson from '../../../../../com/google/gson/Gson';
import JsonDeserializer from '../../../../../com/google/gson/JsonDeserializer';
import GsonContextImpl from '../../../../../com/google/gson/internal/bind/TreeTypeAdapter/GsonContextImpl';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import JsonSerializer from '../../../../../com/google/gson/JsonSerializer';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
export default class TreeTypeAdapter<T> extends TypeAdapter {
    public static class: Class<TreeTypeAdapter<any>>;
    public gson: Gson;
    public constructor(param0: JsonSerializer<any>, param1: JsonDeserializer<any>, param2: Gson, param3: TypeToken<any>, param4: TypeAdapterFactory);
    public read(param0: JsonReader): Object;
    public write(param0: JsonWriter, param1: Object): void;
    public static newFactory(param0: TypeToken<any>, param1: Object): TypeAdapterFactory;
    public static newTypeHierarchyFactory(param0: Class<any>, param1: Object): TypeAdapterFactory;
    public static newFactoryWithMatchRawType(param0: TypeToken<any>, param1: Object): TypeAdapterFactory;
}
