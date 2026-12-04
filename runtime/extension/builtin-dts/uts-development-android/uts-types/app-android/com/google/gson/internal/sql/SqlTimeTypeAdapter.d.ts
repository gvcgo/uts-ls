import Time from '../../../../../java/sql/Time';
import Object from '../../../../../java/lang/Object';
import 1 from '../../../../../com/google/gson/internal/sql/SqlTimeTypeAdapter/1';
import Class from '../../../../../java/lang/Class';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
import DateFormat from '../../../../../java/text/DateFormat';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
export default class SqlTimeTypeAdapter extends TypeAdapter {
    public static class: Class<SqlTimeTypeAdapter>;
    public static FACTORY: TypeAdapterFactory;
    public constructor(param0: any);
    public read(param0: JsonReader): Object;
    public write(param0: JsonWriter, param1: Time): void;
    public write(param0: JsonWriter, param1: Object): void;
    public read(param0: JsonReader): Time;
}
