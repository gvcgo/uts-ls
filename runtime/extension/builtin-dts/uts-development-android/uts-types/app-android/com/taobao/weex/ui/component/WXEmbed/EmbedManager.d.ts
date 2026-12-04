import WXEmbed from '../../../../../../com/taobao/weex/ui/component/WXEmbed';
import Class from '../../../../../../java/lang/Class';
export default interface EmbedManager {
    getEmbed(param0: string): WXEmbed;
    putEmbed(param0: string, param1: WXEmbed): void;
}
