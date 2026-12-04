import Helpers from '../../android/provider/SyncStateContract/Helpers';
import Constants from '../../android/provider/SyncStateContract/Constants';
import Class from '../../java/lang/Class';
import Columns from '../../android/provider/SyncStateContract/Columns';
export default class SyncStateContract {
    public static class: Class<SyncStateContract>;
    static Helpers: typeof Helpers;
    static Constants: typeof Constants;
    static Columns: typeof Columns;
    public constructor();
}
