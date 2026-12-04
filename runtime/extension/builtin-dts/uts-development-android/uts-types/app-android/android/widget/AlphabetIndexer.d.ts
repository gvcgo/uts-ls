import CharSequence from '../../java/lang/CharSequence';
import SectionIndexer from '../../android/widget/SectionIndexer';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import DataSetObserver from '../../android/database/DataSetObserver';
import Cursor from '../../android/database/Cursor';
export default class AlphabetIndexer extends DataSetObserver implements SectionIndexer {
    public static class: Class<AlphabetIndexer>;
    protected mAlphabet: CharSequence;
    protected mColumnIndex: number;
    protected mDataCursor: Cursor;
    public constructor(param0: Cursor, param1: number, param2: CharSequence);
    public getSectionForPosition(param0: number): number;
    public onInvalidated(): void;
    public getPositionForSection(param0: number): number;
    public setCursor(param0: Cursor): void;
    public getSections(): Object[];
    public onChanged(): void;
    protected compare(param0: string, param1: string): number;
}
