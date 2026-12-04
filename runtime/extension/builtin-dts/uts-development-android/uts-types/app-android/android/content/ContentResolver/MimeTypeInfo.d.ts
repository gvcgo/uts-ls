import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
import Icon from '../../../android/graphics/drawable/Icon';
export default class MimeTypeInfo {
    public static class: Class<MimeTypeInfo>;
    public constructor();
    public getLabel(): CharSequence;
    public getContentDescription(): CharSequence;
    public getIcon(): Icon;
}
