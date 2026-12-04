import Context from '../../../../android/content/Context';
import LayoutInflater from '../../../../android/view/LayoutInflater';
import Class from '../../../../java/lang/Class';
import Theme from '../../../../android/content/res/Resources/Theme';
export default class Helper {
    public static class: Class<Helper>;
    public constructor(param0: Context);
    public getDropDownViewInflater(): LayoutInflater;
    public getDropDownViewTheme(): Theme;
    public setDropDownViewTheme(param0: Theme): void;
}
