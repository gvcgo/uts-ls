import List from '../../../../../java/util/List';
import Locale from '../../../../../java/util/Locale';
import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default class WXLocaleModule extends WXModule {
    public static class: Class<WXLocaleModule>;
    public constructor();
    public getLanguage(param0: JSCallback): void;
    public getLanguageSync(): string;
    public getLanguages(): List<any>;
    public getLanguages(param0: JSCallback): void;
}
