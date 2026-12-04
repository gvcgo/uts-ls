import CharSequence from '../../java/lang/CharSequence';
import Class from '../../java/lang/Class';
import Cursor from '../../android/database/Cursor';
export default interface FilterQueryProvider {
    runQuery(param0: CharSequence): Cursor;
}
