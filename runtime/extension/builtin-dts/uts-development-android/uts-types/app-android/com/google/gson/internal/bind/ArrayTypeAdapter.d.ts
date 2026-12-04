import Gson from '../../../../../com/google/gson/Gson';
import Class from '../../../../../java/lang/Class';
import Object from '../../../../../java/lang/Object';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
export default class ArrayTypeAdapter<E> extends TypeAdapter {
    public static class: Class<ArrayTypeAdapter<any>>;
    public static FACTORY: TypeAdapterFactory;
    public constructor(param0: Gson, param1: TypeAdapter<any>, param2: Class<any>);
    public read(param0: JsonReader): Object;
    public write(param0: JsonWriter, param1: Object): void;
}
