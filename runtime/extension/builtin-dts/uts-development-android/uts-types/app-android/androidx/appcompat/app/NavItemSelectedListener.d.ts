import OnItemSelectedListener from '../../../android/widget/AdapterView/OnItemSelectedListener';
import View from '../../../android/view/View';
import OnNavigationListener from '../../../androidx/appcompat/app/ActionBar/OnNavigationListener';
import Class from '../../../java/lang/Class';
import AdapterView from '../../../android/widget/AdapterView';
export default class NavItemSelectedListener implements OnItemSelectedListener {
    public static class: Class<NavItemSelectedListener>;
    public constructor(param0: OnNavigationListener);
    public onItemSelected(param0: AdapterView<any>, param1: View, param2: number, param3: number): void;
    public onNothingSelected(param0: AdapterView<any>): void;
}
