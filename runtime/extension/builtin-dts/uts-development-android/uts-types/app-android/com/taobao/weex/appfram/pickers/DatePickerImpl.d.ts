import AlertDialog from '../../../../../android/app/AlertDialog';
import Context from '../../../../../android/content/Context';
import CharSequence from '../../../../../java/lang/CharSequence';
import Date from '../../../../../java/util/Date';
import Map from '../../../../../java/util/Map';
import SimpleDateFormat from '../../../../../java/text/SimpleDateFormat';
import Class from '../../../../../java/lang/Class';
import OnPickListener from '../../../../../com/taobao/weex/appfram/pickers/DatePickerImpl/OnPickListener';
export default class DatePickerImpl {
    public static class: Class<DatePickerImpl>;
    static OnPickListener: typeof OnPickListener;
    public constructor();
    public static pickTime(param0: Context, param1: string, param2: OnPickListener, param3: Map<any, any>): void;
    public static pickDate(param0: Context, param1: string, param2: string, param3: string, param4: OnPickListener, param5: Map<any, any>): void;
}
