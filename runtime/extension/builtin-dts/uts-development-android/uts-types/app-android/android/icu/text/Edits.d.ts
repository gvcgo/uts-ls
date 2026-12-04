import Iterator from '../../../android/icu/text/Edits/Iterator';
import Class from '../../../java/lang/Class';
export default class Edits {
    public static class: Class<Edits>;
    static Iterator: typeof Iterator;
    public constructor();
    public getCoarseChangesIterator(): Iterator;
    public getCoarseIterator(): Iterator;
    public numberOfChanges(): number;
    public hasChanges(): boolean;
    public mergeAndAppend(param0: Edits, param1: Edits): Edits;
    public getFineIterator(): Iterator;
    public addUnchanged(param0: number): void;
    public addReplace(param0: number, param1: number): void;
    public getFineChangesIterator(): Iterator;
    public reset(): void;
    public lengthDelta(): number;
}
