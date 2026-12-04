import Tab from '../../../android/app/ActionBar/Tab';
import Class from '../../../java/lang/Class';
import FragmentTransaction from '../../../android/app/FragmentTransaction';
export default interface TabListener {
    onTabReselected(param0: Tab, param1: FragmentTransaction): void;
    onTabSelected(param0: Tab, param1: FragmentTransaction): void;
    onTabUnselected(param0: Tab, param1: FragmentTransaction): void;
}
