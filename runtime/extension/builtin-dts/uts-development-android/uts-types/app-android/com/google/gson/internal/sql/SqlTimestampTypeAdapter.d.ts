import Timestamp from '../../../../../java/sql/Timestamp';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
import TypeAdapterFactory from '../../../../../com/google/gson/TypeAdapterFactory';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
import TypeAdapter from '../../../../../com/google/gson/TypeAdapter';
import 1 from '../../../../../com/google/gson/internal/sql/SqlTimestampTypeAdapter/1';
export default class SqlTimestampTypeAdapter extends TypeAdapter {
    public static class: Class<SqlTimestampTypeAdapter>;
    public static FACTORY: TypeAdapterFactory;
    public constructor(param0: TypeAdapter<any>, param1: any);
    public write(param0: JsonWriter, param1: Timestamp): void;
    public read(param0: JsonReader): Object;
    public write(param0: JsonWriter, param1: Object): void;
    public read(param0: JsonReader): Timestamp;
}
