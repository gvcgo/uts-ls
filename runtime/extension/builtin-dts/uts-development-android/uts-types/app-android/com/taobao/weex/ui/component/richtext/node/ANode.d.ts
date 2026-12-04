import 1 from '../../../../../../../com/taobao/weex/ui/component/richtext/node/ANode/1';
import Context from '../../../../../../../android/content/Context';
import SpannableStringBuilder from '../../../../../../../android/text/SpannableStringBuilder';
import RichTextNode from '../../../../../../../com/taobao/weex/ui/component/richtext/node/RichTextNode';
import Map from '../../../../../../../java/util/Map';
import Class from '../../../../../../../java/lang/Class';
export default class ANode extends RichTextNode {
    public static class: Class<ANode>;
    public static NODE_TYPE: string;
    public static HREF: string;
    public constructor(param0: Context, param1: string, param2: string, param3: any);
    public constructor(param0: Context, param1: string, param2: string, param3: string, param4: Map<any, any>, param5: Map<any, any>, param6: any);
    public toString(): string;
    protected isInternalNode(): boolean;
    protected updateSpans(param0: SpannableStringBuilder, param1: number): void;
}
