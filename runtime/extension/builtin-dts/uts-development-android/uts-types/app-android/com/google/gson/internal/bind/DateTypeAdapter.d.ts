import List from '../../../../../java/util/List';
import Date from '../../../../../java/util/Date';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
export default class DateTypeAdapter extends TypeAdapter {
    public static class: Class<DateTypeAdapter>;
    public static FACTORY: TypeAdapterFactory;
    public constructor();
    public read(param0: JsonReader): Object;
    public read(param0: JsonReader): Date;
    public write(param0: JsonWriter, param1: Object): void;
    public write(param0: JsonWriter, param1: Date): void;
}
