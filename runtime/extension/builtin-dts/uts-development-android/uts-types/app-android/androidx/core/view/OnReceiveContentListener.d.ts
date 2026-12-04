import ContentInfoCompat from '../../../androidx/core/view/ContentInfoCompat';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface OnReceiveContentListener {
    onReceiveContent(param0: View, param1: ContentInfoCompat): ContentInfoCompat;
}
