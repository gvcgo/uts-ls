import Context from '../../../../../android/content/Context';
import IWXClipboard from '../../../../../com/taobao/weex/appfram/clipboard/IWXClipboard';
import CharSequence from '../../../../../java/lang/CharSequence';
import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
import Item from '../../../../../android/content/ClipData/Item';
export default class WXClipboardModule extends WXModule implements IWXClipboard {
    public static class: Class<WXClipboardModule>;
    public constructor();
    public getString(param0: JSCallback): void;
    public setString(param0: string): void;
}
