import Context from '../../../../../android/content/Context';
import OnErrorListener from '../../../../../com/taobao/weex/ui/view/IWebView/OnErrorListener';
import IWebView from '../../../../../com/taobao/weex/ui/view/IWebView';
import ProgressBar from '../../../../../android/widget/ProgressBar';
import Intent from '../../../../../android/content/Intent';
import OnMessageListener from '../../../../../com/taobao/weex/ui/view/IWebView/OnMessageListener';
import OnPageListener from '../../../../../com/taobao/weex/ui/view/IWebView/OnPageListener';
import Handler from '../../../../../android/os/Handler';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import WebView from '../../../../../android/webkit/WebView';
export default class WXWebView implements IWebView {
    public static class: Class<WXWebView>;
    public constructor(param0: Context, param1: string);
    public loadDataWithBaseURL(param0: string): void;
    public onActivityResult(param0: number, param1: number, param2: Intent): void;
    public getView(): View;
    public reload(): void;
    public setOnPageListener(param0: OnPageListener): void;
    public destroy(): void;
    public setShowLoading(param0: boolean): void;
    public postMessage(param0: Object): void;
    public setOnErrorListener(param0: OnErrorListener): void;
    public loadUrl(param0: string): void;
    public goForward(): void;
    public setOnMessageListener(param0: OnMessageListener): void;
    public goBack(): void;
}
