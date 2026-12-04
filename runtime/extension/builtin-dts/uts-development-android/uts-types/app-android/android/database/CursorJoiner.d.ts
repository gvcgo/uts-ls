import Iterator from '../../java/util/Iterator';
import { Result } from '../../android/database/CursorJoiner/Result';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Iterable from '../../java/lang/Iterable';
import Cursor from '../../android/database/Cursor';
export default class CursorJoiner implements Iterator, Iterable {
    public static class: Class<CursorJoiner>;
    static Result: typeof Result;
    public constructor(param0: Cursor, param1: string[], param2: Cursor, param3: string[]);
    public hasNext(): boolean;
    public next(): Object;
    public iterator(): Iterator<any>;
    public remove(): void;
    public next(): Result;
}
