import Context from '../../../../../../android/content/Context';
import WXSDKInstance from '../../../../../../com/taobao/weex/WXSDKInstance';
import WXRichTextView from '../../../../../../com/taobao/weex/ui/component/richtext/WXRichTextView';
import Creator from '../../../../../../com/taobao/weex/ui/component/richtext/WXRichText/Creator';
import Spannable from '../../../../../../android/text/Spannable';
import WXText from '../../../../../../com/taobao/weex/ui/component/WXText';
import WXVContainer from '../../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../../com/taobao/weex/ui/action/BasicComponentData';
import List from '../../../../../../java/util/List';
import RichTextNode from '../../../../../../com/taobao/weex/ui/component/richtext/node/RichTextNode';
import Map from '../../../../../../java/util/Map';
import View from '../../../../../../android/view/View';
import Class from '../../../../../../java/lang/Class';
import WXTextView from '../../../../../../com/taobao/weex/ui/view/WXTextView';
export default class WXRichText extends WXText {
    public static class: Class<WXRichText>;
    static Creator: typeof Creator;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>);
    public removeChildNode(param0: string, param1: string): void;
    protected initComponentHostView(param0: Context): WXTextView;
    protected initComponentHostView(param0: Context): WXRichTextView;
    public updateChildNodeAttrs(param0: string, param1: Map<any, any>): void;
    public AddChildNode(param0: string, param1: string, param2: string, param3: Map<any, any>, param4: Map<any, any>): void;
    protected initComponentHostView(param0: Context): View;
    public updateChildNodeStyles(param0: string, param1: Map<any, any>): void;
}
