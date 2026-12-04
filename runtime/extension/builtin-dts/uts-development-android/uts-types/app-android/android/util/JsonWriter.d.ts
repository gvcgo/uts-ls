import Closeable from '../../java/io/Closeable';
import Writer from '../../java/io/Writer';
import Class from '../../java/lang/Class';
import Number from '../../java/lang/Number';
export default class JsonWriter implements Closeable {
    public static class: Class<JsonWriter>;
    public constructor(param0: Writer);
    public setIndent(param0: string): void;
    public flush(): void;
    public value(param0: string): JsonWriter;
    public endObject(): JsonWriter;
    public close(): void;
    public name(param0: string): JsonWriter;
    public endArray(): JsonWriter;
    public value(param0: number): JsonWriter;
    public value(param0: number): JsonWriter;
    public isLenient(): boolean;
    public beginArray(): JsonWriter;
    public value(param0: boolean): JsonWriter;
    public beginObject(): JsonWriter;
    public setLenient(param0: boolean): void;
    public nullValue(): JsonWriter;
    public value(param0: Number): JsonWriter;
}
