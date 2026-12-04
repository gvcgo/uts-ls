import Context from '../../../android/content/Context';
import CharSequence from '../../../java/lang/CharSequence';
import Editable from '../../../android/text/Editable';
import OnReceiveContentListener from '../../../androidx/core/view/OnReceiveContentListener';
import ContentInfoCompat from '../../../androidx/core/view/ContentInfoCompat';
import ClipData from '../../../android/content/ClipData';
import TextView from '../../../android/widget/TextView';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Item from '../../../android/content/ClipData/Item';
export default class TextViewOnReceiveContentListener implements OnReceiveContentListener {
    public static class: Class<TextViewOnReceiveContentListener>;
    public constructor();
    public onReceiveContent(param0: View, param1: ContentInfoCompat): ContentInfoCompat;
}
