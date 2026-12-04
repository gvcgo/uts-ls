import OnErrorListener from '../../../../../com/taobao/weex/ui/view/IWebView/OnErrorListener';
import OnPageListener from '../../../../../com/taobao/weex/ui/view/IWebView/OnPageListener';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Intent from '../../../../../android/content/Intent';
import Class from '../../../../../java/lang/Class';
import OnMessageListener from '../../../../../com/taobao/weex/ui/view/IWebView/OnMessageListener';
export default interface IWebView {
    static OnPageListener: typeof OnPageListener;
    static OnMessageListener: typeof OnMessageListener;
    static OnErrorListener: typeof OnErrorListener;
    getView(): View;
    reload(): void;
    setOnPageListener(param0: OnPageListener): void;
    destroy(): void;
    setShowLoading(param0: boolean): void;
    postMessage(param0: Object): void;
    setOnErrorListener(param0: OnErrorListener): void;
    loadUrl(param0: string): void;
    loadDataWithBaseURL(param0: string): void;
    goForward(): void;
    onActivityResult(param0: number, param1: number, param2: Intent): void;
    setOnMessageListener(param0: OnMessageListener): void;
    goBack(): void;
}
