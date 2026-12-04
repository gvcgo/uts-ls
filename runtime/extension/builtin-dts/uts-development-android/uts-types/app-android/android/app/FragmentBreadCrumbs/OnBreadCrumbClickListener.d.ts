import BackStackEntry from '../../../android/app/FragmentManager/BackStackEntry';
import Class from '../../../java/lang/Class';
export default interface OnBreadCrumbClickListener {
    onBreadCrumbClick(param0: BackStackEntry, param1: number): boolean;
}
