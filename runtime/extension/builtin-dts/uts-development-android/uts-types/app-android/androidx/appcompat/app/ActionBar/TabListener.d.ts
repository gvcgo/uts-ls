import Class from '../../../../java/lang/Class';
import FragmentTransaction from '../../../../androidx/fragment/app/FragmentTransaction';
import Tab from '../../../../androidx/appcompat/app/ActionBar/Tab';
export default interface TabListener {
    onTabReselected(param0: Tab, param1: FragmentTransaction): void;
    onTabSelected(param0: Tab, param1: FragmentTransaction): void;
    onTabUnselected(param0: Tab, param1: FragmentTransaction): void;
}
