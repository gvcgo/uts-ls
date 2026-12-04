import AlertDialog from '../../android/app/AlertDialog';
import Context from '../../android/content/Context';
import Bundle from '../../android/os/Bundle';
import OnClickListener from '../../android/content/DialogInterface/OnClickListener';
import Class from '../../java/lang/Class';
import OnDateSetListener from '../../android/app/DatePickerDialog/OnDateSetListener';
import DatePicker from '../../android/widget/DatePicker';
import DialogInterface from '../../android/content/DialogInterface';
import OnDateChangedListener from '../../android/widget/DatePicker/OnDateChangedListener';
export default class DatePickerDialog extends AlertDialog implements OnClickListener, OnDateChangedListener {
    public static class: Class<DatePickerDialog>;
    static OnDateSetListener: typeof OnDateSetListener;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: number);
    public constructor(param0: Context, param1: number, param2: OnDateSetListener, param3: number, param4: number, param5: number);
    public constructor(param0: Context, param1: OnDateSetListener, param2: number, param3: number, param4: number);
    public updateDate(param0: number, param1: number, param2: number): void;
    public onRestoreInstanceState(param0: Bundle): void;
    public onClick(param0: DialogInterface, param1: number): void;
    public getDatePicker(): DatePicker;
    public onDateChanged(param0: DatePicker, param1: number, param2: number, param3: number): void;
    public setOnDateSetListener(param0: OnDateSetListener): void;
    public onSaveInstanceState(): Bundle;
}
