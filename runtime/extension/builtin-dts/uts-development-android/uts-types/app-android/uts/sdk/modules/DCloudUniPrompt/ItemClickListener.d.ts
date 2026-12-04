import AlertDialog from '../../../../android/app/AlertDialog';
import ShowActionSheetOptions from '../../../../uts/sdk/modules/DCloudUniPrompt/ShowActionSheetOptions';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
import OnClickListener from '../../../../android/view/View/OnClickListener';
export default class ItemClickListener implements OnClickListener {
    public static class: Class<ItemClickListener>;
    public constructor(param0: AlertDialog, param1: ShowActionSheetOptions, param2: Number);
    public getHostStyle(): ShowActionSheetOptions;
    public setHost(param0: AlertDialog): void;
    public setHostIndex(param0: Number): void;
    public getHost(): AlertDialog;
    public setHostStyle(param0: ShowActionSheetOptions): void;
    public getHostIndex(): Number;
    public onClick(param0: View | undefined): void;
}
