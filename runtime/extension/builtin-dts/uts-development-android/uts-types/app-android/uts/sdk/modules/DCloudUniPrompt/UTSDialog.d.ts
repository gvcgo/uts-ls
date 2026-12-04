import Context from '../../../../android/content/Context';
import TextView from '../../../../android/widget/TextView';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import Dialog from '../../../../android/app/Dialog';
import ShowModalOptions from '../../../../uts/sdk/modules/DCloudUniPrompt/ShowModalOptions';
import EditText from '../../../../android/widget/EditText';
import OnClickListener from '../../../../android/view/View/OnClickListener';
export default class UTSDialog extends Dialog implements OnClickListener {
    public static class: Class<UTSDialog>;
    public constructor(param0: Context);
    public getEt_content(): EditText;
    public setHostStyle(param0: ShowModalOptions | undefined): void;
    public getTvCancelAction(): TextView;
    public setTvSureAction(param0: TextView): void;
    public setTv_content(param0: TextView): void;
    public getView_split_line_v(): View;
    public onClick(param0: View): void;
    public setView_split_line_v(param0: View): void;
    public setEt_content(param0: EditText): void;
    public initStyle(param0: ShowModalOptions): void;
    public getTv_content(): TextView;
    public setTv_title(param0: TextView): void;
    public getHostStyle(): ShowModalOptions | undefined;
    public getTv_title(): TextView;
    public setTvCancelAction(param0: TextView): void;
    public getTvSureAction(): TextView;
}
