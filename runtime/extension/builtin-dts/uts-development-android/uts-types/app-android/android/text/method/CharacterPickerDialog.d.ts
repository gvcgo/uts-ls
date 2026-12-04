import Context from '../../../android/content/Context';
import OnItemClickListener from '../../../android/widget/AdapterView/OnItemClickListener';
import Bundle from '../../../android/os/Bundle';
import Dialog from '../../../android/app/Dialog';
import Editable from '../../../android/text/Editable';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import AdapterView from '../../../android/widget/AdapterView';
import OnClickListener from '../../../android/view/View/OnClickListener';
export default class CharacterPickerDialog extends Dialog implements OnItemClickListener, OnClickListener {
    public static class: Class<CharacterPickerDialog>;
    public constructor(param0: Context, param1: View, param2: Editable, param3: string, param4: boolean);
    protected onCreate(param0: Bundle): void;
    public onClick(param0: View): void;
    public onItemClick(param0: AdapterView<any>, param1: View, param2: number, param3: number): void;
}
