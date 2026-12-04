import Class from '../../../../../java/lang/Class';
import Activity from '../../../../../android/app/Activity';
export default interface INavigator {
    push(param0: Activity, param1: string): boolean;
    pop(param0: Activity, param1: string): boolean;
}
