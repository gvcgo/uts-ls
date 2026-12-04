import Class from '../../../../java/lang/Class';
import MenuItem from '../../../../android/view/MenuItem';
export default interface OnActionExpandListener {
    onMenuItemActionCollapse(param0: MenuItem): boolean;
    onMenuItemActionExpand(param0: MenuItem): boolean;
}
