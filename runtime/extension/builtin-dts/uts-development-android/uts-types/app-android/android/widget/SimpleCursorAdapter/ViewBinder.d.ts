import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Cursor from '../../../android/database/Cursor';
export default interface ViewBinder {
    setViewValue(param0: View, param1: Cursor, param2: number): boolean;
}
