import Class from '../../../../java/lang/Class';
import Delegate from '../../../../androidx/appcompat/app/ActionBarDrawerToggle/Delegate';
export default interface DelegateProvider {
    getDrawerToggleDelegate(): Delegate;
}
