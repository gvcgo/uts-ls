import Context from '../../../android/content/Context';
import Bundle from '../../../android/os/Bundle';
import Fragment from '../../../androidx/fragment/app/Fragment';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default class FragmentContainer {
    public static class: Class<FragmentContainer>;
    public constructor();
    public onFindViewById(param0: number): View;
    public onHasView(): boolean;
    public instantiate(param0: Context, param1: string, param2: Bundle): Fragment;
}
