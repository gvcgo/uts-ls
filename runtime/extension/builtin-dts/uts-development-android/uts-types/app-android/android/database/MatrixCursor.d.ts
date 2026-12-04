import AbstractCursor from '../../android/database/AbstractCursor';
import Iterable from '../../java/lang/Iterable';
import RowBuilder from '../../android/database/MatrixCursor/RowBuilder';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class MatrixCursor extends AbstractCursor {
    public static class: Class<MatrixCursor>;
    public constructor(param0: string[], param1: number);
    public constructor(param0: string[]);
    public getType(param0: number): number;
    public getColumnNames(): string[];
    public getFloat(param0: number): number;
    public getShort(param0: number): number;
    public isNull(param0: number): boolean;
    public getDouble(param0: number): number;
    public getString(param0: number): string;
    public addRow(param0: Iterable<any>): void;
    public getLong(param0: number): number;
    public getBlob(param0: number): number[];
    public addRow(param0: Object[]): void;
    public getInt(param0: number): number;
    public getCount(): number;
    public newRow(): RowBuilder;
}
