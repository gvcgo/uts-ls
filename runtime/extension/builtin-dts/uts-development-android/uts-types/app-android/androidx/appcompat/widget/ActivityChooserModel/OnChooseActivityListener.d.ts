import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
import ActivityChooserModel from '../../../../androidx/appcompat/widget/ActivityChooserModel';
export default interface OnChooseActivityListener {
    onChooseActivity(param0: ActivityChooserModel, param1: Intent): boolean;
}
