import JsonElement from '../../../com/google/gson/JsonElement';
import Iterator from '../../../java/util/Iterator';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Reader from '../../../java/io/Reader';
import JsonReader from '../../../com/google/gson/stream/JsonReader';
export default class JsonStreamParser implements Iterator {
    public static class: Class<JsonStreamParser>;
    public constructor(param0: string);
    public constructor(param0: Reader);
    public hasNext(): boolean;
    public next(): Object;
    public remove(): void;
    public next(): JsonElement;
}
