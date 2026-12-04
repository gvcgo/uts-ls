import CalendarView from '../../../android/widget/CalendarView';
import Class from '../../../java/lang/Class';
export default interface OnDateChangeListener {
    onSelectedDayChange(param0: CalendarView, param1: number, param2: number, param3: number): void;
}
