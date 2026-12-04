import Fragment from '../../android/app/Fragment';
import Bundle from '../../android/os/Bundle';
import LayoutInflater from '../../android/view/LayoutInflater';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import WebView from '../../android/webkit/WebView';
import ViewGroup from '../../android/view/ViewGroup';
export default class WebViewFragment extends Fragment {
    public static class: Class<WebViewFragment>;
    public constructor();
    public onDestroy(): void;
    public onResume(): void;
    public onDestroyView(): void;
    public onPause(): void;
    public onCreateView(param0: LayoutInflater, param1: ViewGroup, param2: Bundle): View;
    public getWebView(): WebView;
}
