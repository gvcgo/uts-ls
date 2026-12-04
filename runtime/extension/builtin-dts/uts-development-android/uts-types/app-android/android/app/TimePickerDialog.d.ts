import AlertDialog from '../../android/app/AlertDialog';
import Context from '../../android/content/Context';
import Bundle from '../../android/os/Bundle';
import OnTimeSetListener from '../../android/app/TimePickerDialog/OnTimeSetListener';
import OnClickListener from '../../android/content/DialogInterface/OnClickListener';
import OnTimeChangedListener from '../../android/widget/TimePicker/OnTimeChangedListener';
import TimePicker from '../../android/widget/TimePicker';
import Class from '../../java/lang/Class';
import DialogInterface from '../../android/content/DialogInterface';
export default class TimePickerDialog extends AlertDialog implements OnClickListener, OnTimeChangedListener {
    public static class: Class<TimePickerDialog>;
    static OnTimeSetListener: typeof OnTimeSetListener;
    public constructor(param0: Context, param1: OnTimeSetListener, param2: number, param3: number, param4: boolean);
    public constructor(param0: Context, param1: number, param2: OnTimeSetListener, param3: number, param4: number, param5: boolean);
    public onRestoreInstanceState(param0: Bundle): void;
    public updateTime(param0: number, param1: number): void;
    public onTimeChanged(param0: TimePicker, param1: number, param2: number): void;
    public onClick(param0: DialogInterface, param1: number): void;
    public onSaveInstanceState(): Bundle;
    public show(): void;
}
