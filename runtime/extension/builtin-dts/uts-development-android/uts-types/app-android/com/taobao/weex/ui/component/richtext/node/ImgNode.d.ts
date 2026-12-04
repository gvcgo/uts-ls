import Context from '../../../../../../../android/content/Context';
import SpannableStringBuilder from '../../../../../../../android/text/SpannableStringBuilder';
import WXSDKInstance from '../../../../../../../com/taobao/weex/WXSDKInstance';
import 1 from '../../../../../../../com/taobao/weex/ui/component/richtext/node/ImgNode/1';
import RichTextNode from '../../../../../../../com/taobao/weex/ui/component/richtext/node/RichTextNode';
import Map from '../../../../../../../java/util/Map';
import Class from '../../../../../../../java/lang/Class';
import ImgSpan from '../../../../../../../com/taobao/weex/ui/component/richtext/span/ImgSpan';
export default class ImgNode extends RichTextNode {
    public static class: Class<ImgNode>;
    public static NODE_TYPE: string;
    public constructor(param0: Context, param1: string, param2: string, param3: any);
    public constructor(param0: Context, param1: string, param2: string, param3: string, param4: Map<any, any>, param5: Map<any, any>, param6: any);
    public toString(): string;
    protected isInternalNode(): boolean;
    protected updateSpans(param0: SpannableStringBuilder, param1: number): void;
}
