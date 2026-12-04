import ToNumberStrategy from '../../../../../com/google/gson/ToNumberStrategy';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import Number from '../../../../../java/lang/Number';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
export default class NumberTypeAdapter extends TypeAdapter {
    public static class: Class<NumberTypeAdapter>;
    public read(param0: JsonReader): Object;
    public write(param0: JsonWriter, param1: Number): void;
    public read(param0: JsonReader): Number;
    public write(param0: JsonWriter, param1: Object): void;
    public static getFactory(param0: ToNumberStrategy): TypeAdapterFactory;
}
