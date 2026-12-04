import { JsonToken } from '../../android/util/JsonToken';
import Closeable from '../../java/io/Closeable';
import Class from '../../java/lang/Class';
import Reader from '../../java/io/Reader';
export default class JsonReader implements Closeable {
    public static class: Class<JsonReader>;
    public constructor(param0: Reader);
    public toString(): string;
    public nextNull(): void;
    public beginArray(): void;
    public nextBoolean(): boolean;
    public nextLong(): number;
    public close(): void;
    public endObject(): void;
    public peek(): JsonToken;
    public hasNext(): boolean;
    public nextDouble(): number;
    public isLenient(): boolean;
    public nextInt(): number;
    public endArray(): void;
    public setLenient(param0: boolean): void;
    public nextString(): string;
    public skipValue(): void;
    public nextName(): string;
    public beginObject(): void;
}
