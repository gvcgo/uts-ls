import Context from '../../../../../../../android/content/Context';
import RichTextNode from '../../../../../../../com/taobao/weex/ui/component/richtext/node/RichTextNode';
import Map from '../../../../../../../java/util/Map';
import Class from '../../../../../../../java/lang/Class';
export default interface RichTextNodeCreator<T> {
    createRichTextNode(param0: Context, param1: string, param2: string, param3: string, param4: Map<any, any>, param5: Map<any, any>): RichTextNode;
    createRichTextNode(param0: Context, param1: string, param2: string): RichTextNode;
}
