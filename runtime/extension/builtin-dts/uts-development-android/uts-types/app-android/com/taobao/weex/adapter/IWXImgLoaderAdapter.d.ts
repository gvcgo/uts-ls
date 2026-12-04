import ImageView from '../../../../android/widget/ImageView';
import WXImageStrategy from '../../../../com/taobao/weex/common/WXImageStrategy';
import Class from '../../../../java/lang/Class';
import { WXImageQuality } from '../../../../com/taobao/weex/dom/WXImageQuality';
export default interface IWXImgLoaderAdapter {
    setImage(param0: string, param1: ImageView, param2: WXImageQuality, param3: WXImageStrategy): void;
}
