import AlertDialog from '../../../../../android/app/AlertDialog';
import Context from '../../../../../android/content/Context';
import Class from '../../../../../java/lang/Class';
export default class DCloudAlertDialog extends AlertDialog {
    public static class: Class<DCloudAlertDialog>;
    public hasNavigationBar: boolean;
    public static DARK_THEME: number;
    public static LIGHT_THEME: number;
    public constructor(param0: Context, param1: boolean);
    public constructor(param0: Context, param1: number, param2: boolean);
    public show(): void;
}
