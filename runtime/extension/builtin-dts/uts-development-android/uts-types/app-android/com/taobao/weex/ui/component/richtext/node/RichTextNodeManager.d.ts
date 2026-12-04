import Context from '../../../../../../../android/content/Context';
import RichTextNodeCreator from '../../../../../../../com/taobao/weex/ui/component/richtext/node/RichTextNodeCreator';
import RichTextNode from '../../../../../../../com/taobao/weex/ui/component/richtext/node/RichTextNode';
import Map from '../../../../../../../java/util/Map';
import JSONObject from '../../../../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../../../../java/lang/Class';
export default class RichTextNodeManager {
    public static class: Class<RichTextNodeManager>;
    public constructor();
    public static createRichTextNode(param0: Context, param1: string, param2: string, param3: JSONObject): RichTextNode;
    public static createRichTextNode(param0: Context, param1: string, param2: string, param3: string, param4: string, param5: Map<any, any>, param6: Map<any, any>): RichTextNode;
    public static registerTextNode(param0: string, param1: RichTextNodeCreator<any>): void;
}
