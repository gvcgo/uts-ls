import AbstractCursor from '../../android/database/AbstractCursor';
import ContentObserver from '../../android/database/ContentObserver';
import Class from '../../java/lang/Class';
import DataSetObserver from '../../android/database/DataSetObserver';
import Cursor from '../../android/database/Cursor';
export default class MergeCursor extends AbstractCursor {
    public static class: Class<MergeCursor>;
    public constructor(param0: Cursor[]);
    public getType(param0: number): number;
    public getColumnNames(): string[];
    public getFloat(param0: number): number;
    public getShort(param0: number): number;
    public isNull(param0: number): boolean;
    public getDouble(param0: number): number;
    public unregisterDataSetObserver(param0: DataSetObserver): void;
    public requery(): boolean;
    public getString(param0: number): string;
    public close(): void;
    public registerContentObserver(param0: ContentObserver): void;
    public getLong(param0: number): number;
    public onMove(param0: number, param1: number): boolean;
    public getBlob(param0: number): number[];
    public registerDataSetObserver(param0: DataSetObserver): void;
    public getInt(param0: number): number;
    public deactivate(): void;
    public getCount(): number;
    public unregisterContentObserver(param0: ContentObserver): void;
}
