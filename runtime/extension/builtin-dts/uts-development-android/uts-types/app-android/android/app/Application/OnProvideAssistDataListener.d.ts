import Bundle from '../../../android/os/Bundle';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
export default interface OnProvideAssistDataListener {
    onProvideAssistData(param0: Activity, param1: Bundle): void;
}
