import Gson from '../../../../../com/google/gson/Gson';
import 1 from '../../../../../com/google/gson/internal/bind/ObjectTypeAdapter/1';
import ToNumberStrategy from '../../../../../com/google/gson/ToNumberStrategy';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
export default class ObjectTypeAdapter extends TypeAdapter {
    public static class: Class<ObjectTypeAdapter>;
    public constructor(param0: Gson, param1: ToNumberStrategy, param2: any);
    public read(param0: JsonReader): Object;
    public write(param0: JsonWriter, param1: Object): void;
    public static getFactory(param0: ToNumberStrategy): TypeAdapterFactory;
}
