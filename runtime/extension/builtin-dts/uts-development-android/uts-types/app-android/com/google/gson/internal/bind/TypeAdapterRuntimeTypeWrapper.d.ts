import Type from '../../../../../java/lang/reflect/Type';
import Gson from '../../../../../com/google/gson/Gson';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
export default class TypeAdapterRuntimeTypeWrapper<T> extends TypeAdapter {
    public static class: Class<TypeAdapterRuntimeTypeWrapper<any>>;
    public constructor(param0: Gson, param1: TypeAdapter<any>, param2: Type);
    public read(param0: JsonReader): Object;
    public write(param0: JsonWriter, param1: Object): void;
}
