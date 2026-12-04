import AlertDialog from '../../../../android/app/AlertDialog';
import ShowActionSheetOptions from '../../../../uts/sdk/modules/DCloudUniPrompt/ShowActionSheetOptions';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import OnClickListener from '../../../../android/view/View/OnClickListener';
export default class CancelClickListener implements OnClickListener {
    public static class: Class<CancelClickListener>;
    public constructor(param0: AlertDialog, param1: ShowActionSheetOptions);
    public getHostStyle(): ShowActionSheetOptions;
    public setHost(param0: AlertDialog): void;
    public getHost(): AlertDialog;
    public setHostStyle(param0: ShowActionSheetOptions): void;
    public onClick(param0: View | undefined): void;
}
