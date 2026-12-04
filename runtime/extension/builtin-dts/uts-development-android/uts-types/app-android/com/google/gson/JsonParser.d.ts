import JsonElement from '../../../com/google/gson/JsonElement';
import Class from '../../../java/lang/Class';
import Reader from '../../../java/io/Reader';
import JsonReader from '../../../com/google/gson/stream/JsonReader';
export default class JsonParser {
    public static class: Class<JsonParser>;
    public constructor();
    public parse(param0: string): JsonElement;
    public parse(param0: JsonReader): JsonElement;
    public parse(param0: Reader): JsonElement;
    public static parseString(param0: string): JsonElement;
    public static parseReader(param0: JsonReader): JsonElement;
    public static parseReader(param0: Reader): JsonElement;
}
