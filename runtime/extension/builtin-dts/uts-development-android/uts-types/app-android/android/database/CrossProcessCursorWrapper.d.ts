import CursorWindow from '../../android/database/CursorWindow';
import Class from '../../java/lang/Class';
import CrossProcessCursor from '../../android/database/CrossProcessCursor';
import CursorWrapper from '../../android/database/CursorWrapper';
import Cursor from '../../android/database/Cursor';
export default class CrossProcessCursorWrapper extends CursorWrapper implements CrossProcessCursor {
    public static class: Class<CrossProcessCursorWrapper>;
    public constructor(param0: Cursor);
    public fillWindow(param0: number, param1: CursorWindow): void;
    public onMove(param0: number, param1: number): boolean;
    public getWindow(): CursorWindow;
}
