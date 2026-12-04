import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
import Activity from '../../../../android/app/Activity';
export default interface PermissionCompatDelegate {
    requestPermissions(param0: Activity, param1: string[], param2: number): boolean;
    onActivityResult(param0: Activity, param1: number, param2: number, param3: Intent): boolean;
}
