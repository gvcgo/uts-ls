import SpinnerAdapter from '../../../android/widget/SpinnerAdapter';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import Helper from '../../../androidx/appcompat/widget/ThemedSpinnerAdapter/Helper';
export default interface ThemedSpinnerAdapter extends SpinnerAdapter {
    static Helper: typeof Helper;
    getDropDownViewTheme(): Theme;
    setDropDownViewTheme(param0: Theme): void;
}
