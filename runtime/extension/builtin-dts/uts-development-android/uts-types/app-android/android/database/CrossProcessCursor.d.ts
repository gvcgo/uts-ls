import CursorWindow from '../../android/database/CursorWindow';
import Class from '../../java/lang/Class';
import Cursor from '../../android/database/Cursor';
export default interface CrossProcessCursor extends Cursor {
    fillWindow(param0: number, param1: CursorWindow): void;
    onMove(param0: number, param1: number): boolean;
    getWindow(): CursorWindow;
}
