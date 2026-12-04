import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
import ShareActionProvider from '../../../../androidx/appcompat/widget/ShareActionProvider';
export default interface OnShareTargetSelectedListener {
    onShareTargetSelected(param0: ShareActionProvider, param1: Intent): boolean;
}
