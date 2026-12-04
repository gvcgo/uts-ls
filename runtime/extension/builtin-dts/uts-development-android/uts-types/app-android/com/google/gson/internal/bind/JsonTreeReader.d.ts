import JsonElement from '../../../../../com/google/gson/JsonElement';
import { JsonToken } from '../../../../../com/google/gson/stream/JsonToken';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import Reader from '../../../../../java/io/Reader';
import JsonReader from '../../../../../com/google/gson/stream/JsonReader';
export default class JsonTreeReader extends JsonReader {
    public static class: Class<JsonTreeReader>;
    public constructor(param0: JsonElement);
    public getPath(): string;
    public toString(): string;
    public beginArray(): void;
    public nextBoolean(): boolean;
    public nextLong(): number;
    public close(): void;
    public promoteNameToValue(): void;
    public endObject(): void;
    public nextJsonElement(): JsonElement;
    public peek(): JsonToken;
    public endArray(): void;
    public nextString(): string;
    public skipValue(): void;
    public beginObject(): void;
    public nextNull(): void;
    public hasNext(): boolean;
    public nextDouble(): number;
    public nextInt(): number;
    public nextName(): string;
}
