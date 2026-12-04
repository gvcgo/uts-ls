import CharArrayBuffer from '../../android/database/CharArrayBuffer';
import AbstractCursor from '../../android/database/AbstractCursor';
import CursorWindow from '../../android/database/CursorWindow';
import Class from '../../java/lang/Class';
export default class AbstractWindowedCursor extends AbstractCursor {
    public static class: Class<AbstractWindowedCursor>;
    protected mWindow: CursorWindow;
    public constructor();
    public getType(param0: number): number;
    public copyStringToBuffer(param0: number, param1: CharArrayBuffer): void;
    public getFloat(param0: number): number;
    public isLong(param0: number): boolean;
    public getShort(param0: number): number;
    public isNull(param0: number): boolean;
    public isFloat(param0: number): boolean;
    public getDouble(param0: number): number;
    public getString(param0: number): string;
    public getWindow(): CursorWindow;
    public setWindow(param0: CursorWindow): void;
    public isString(param0: number): boolean;
    public getLong(param0: number): number;
    public isBlob(param0: number): boolean;
    public getBlob(param0: number): number[];
    protected checkPosition(): void;
    public getInt(param0: number): number;
    public hasWindow(): boolean;
}
