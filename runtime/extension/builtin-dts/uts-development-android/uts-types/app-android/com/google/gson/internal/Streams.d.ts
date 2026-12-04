import JsonElement from '../../../../com/google/gson/JsonElement';
import Appendable from '../../../../java/lang/Appendable';
import Writer from '../../../../java/io/Writer';
import Class from '../../../../java/lang/Class';
import JsonWriter from '../../../../com/google/gson/stream/JsonWriter';
import JsonReader from '../../../../com/google/gson/stream/JsonReader';
export default class Streams {
    public static class: Class<Streams>;
    public static parse(param0: JsonReader): JsonElement;
    public static writerForAppendable(param0: Appendable): Writer;
    public static write(param0: JsonElement, param1: JsonWriter): void;
}
