import Bundle from '../../../android/os/Bundle';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
import ResolveInfo from '../../../android/content/pm/ResolveInfo';
export default class ListItem {
    public static class: Class<ListItem>;
    public extras: Bundle;
    public icon: Drawable;
    public label: CharSequence;
    public packageName: string;
    public resolveInfo: ResolveInfo;
    public className: string;
    public constructor();
}
