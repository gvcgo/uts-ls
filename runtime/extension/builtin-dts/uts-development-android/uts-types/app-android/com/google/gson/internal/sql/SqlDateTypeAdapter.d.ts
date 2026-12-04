import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
import DateFormat from '../../../../../java/text/DateFormat';
import 1 from '../../../../../com/google/gson/internal/sql/SqlDateTypeAdapter/1';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
import Date from '../../../../../java/sql/Date';
export default class SqlDateTypeAdapter extends TypeAdapter {
    public static class: Class<SqlDateTypeAdapter>;
    public static FACTORY: TypeAdapterFactory;
    public constructor(param0: any);
    public read(param0: JsonReader): Object;
    public read(param0: JsonReader): Date;
    public write(param0: JsonWriter, param1: Date): void;
    public write(param0: JsonWriter, param1: Object): void;
}
