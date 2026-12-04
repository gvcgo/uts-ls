import Picture from '../../../android/graphics/Picture';
import Class from '../../../java/lang/Class';
import WebView from '../../../android/webkit/WebView';
export default interface PictureListener {
    onNewPicture(param0: WebView, param1: Picture): void;
}
