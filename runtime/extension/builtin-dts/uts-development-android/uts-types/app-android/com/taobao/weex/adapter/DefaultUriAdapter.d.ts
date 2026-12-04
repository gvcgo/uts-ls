import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import URIAdapter from '../../../../com/taobao/weex/adapter/URIAdapter';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
import Builder from '../../../../android/net/Uri/Builder';
export default class DefaultUriAdapter implements URIAdapter {
    public static class: Class<DefaultUriAdapter>;
    public constructor();
    public rewrite(param0: string, param1: string, param2: Uri): Uri;
    public rewrite(param0: WXSDKInstance, param1: string, param2: Uri): Uri;
}
