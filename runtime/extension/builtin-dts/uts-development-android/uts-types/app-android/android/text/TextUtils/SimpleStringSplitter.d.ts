import Iterator from '../../../java/util/Iterator';
import StringSplitter from '../../../android/text/TextUtils/StringSplitter';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class SimpleStringSplitter implements StringSplitter, Iterator {
    public static class: Class<SimpleStringSplitter>;
    public constructor(param0: string);
    public hasNext(): boolean;
    public next(): Object;
    public iterator(): Iterator<any>;
    public remove(): void;
    public setString(param0: string): void;
    public next(): string;
}
