import JsonElement from '../../../com/google/gson/JsonElement';
import Writer from '../../../java/io/Writer';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Reader from '../../../java/io/Reader';
import JsonWriter from '../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../com/google/gson/stream/JsonReader';
export default class TypeAdapter<T> {
    public static class: Class<TypeAdapter<any>>;
    public constructor();
    public toJson(param0: Writer, param1: Object): void;
    public fromJson(param0: string): Object;
    public read(param0: JsonReader): Object;
    public toJson(param0: Object): string;
    public fromJsonTree(param0: JsonElement): Object;
    public fromJson(param0: Reader): Object;
    public write(param0: JsonWriter, param1: Object): void;
    public nullSafe(): TypeAdapter<any>;
    public toJsonTree(param0: Object): JsonElement;
}
