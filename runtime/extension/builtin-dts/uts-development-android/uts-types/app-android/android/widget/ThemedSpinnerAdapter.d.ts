import SpinnerAdapter from '../../android/widget/SpinnerAdapter';
import Class from '../../java/lang/Class';
import Theme from '../../android/content/res/Resources/Theme';
export default interface ThemedSpinnerAdapter extends SpinnerAdapter {
    getDropDownViewTheme(): Theme;
    setDropDownViewTheme(param0: Theme): void;
}
