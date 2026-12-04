import WebViewRenderProcess from '../../android/webkit/WebViewRenderProcess';
import Class from '../../java/lang/Class';
import WebView from '../../android/webkit/WebView';
export default class WebViewRenderProcessClient {
    public static class: Class<WebViewRenderProcessClient>;
    public constructor();
    public onRenderProcessResponsive(param0: WebView, param1: WebViewRenderProcess): void;
    public onRenderProcessUnresponsive(param0: WebView, param1: WebViewRenderProcess): void;
}
