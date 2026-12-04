import JsonElement from '../../../../../com/google/gson/JsonElement';
import List from '../../../../../java/util/List';
import Writer from '../../../../../java/io/Writer';
import Boolean from '../../../../../java/lang/Boolean';
import Class from '../../../../../java/lang/Class';
import JsonPrimitive from '../../../../../com/google/gson/JsonPrimitive';
import Number from '../../../../../java/lang/Number';
import JsonWriter from '../../../../../com/google/gson/stream/JsonWriter';
export default class JsonTreeWriter extends JsonWriter {
    public static class: Class<JsonTreeWriter>;
    public constructor();
    public endArray(): JsonWriter;
    public value(param0: boolean): JsonWriter;
    public close(): void;
    public get(): JsonElement;
    public name(param0: string): JsonWriter;
    public value(param0: Number): JsonWriter;
    public value(param0: number): JsonWriter;
    public endObject(): JsonWriter;
    public value(param0: Boolean): JsonWriter;
    public value(param0: number): JsonWriter;
    public flush(): void;
    public value(param0: string): JsonWriter;
    public beginArray(): JsonWriter;
    public beginObject(): JsonWriter;
    public nullValue(): JsonWriter;
}
