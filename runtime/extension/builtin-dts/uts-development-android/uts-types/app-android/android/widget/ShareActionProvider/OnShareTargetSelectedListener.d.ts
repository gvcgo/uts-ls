import ShareActionProvider from '../../../android/widget/ShareActionProvider';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
export default interface OnShareTargetSelectedListener {
    onShareTargetSelected(param0: ShareActionProvider, param1: Intent): boolean;
}
