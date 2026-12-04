import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import ContentInfo from '../../android/view/ContentInfo';
export default interface OnReceiveContentListener {
    onReceiveContent(param0: View, param1: ContentInfo): ContentInfo;
}
