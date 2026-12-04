import Handler from '../../../../../../android/os/Handler';
import Map from '../../../../../../java/util/Map';
import Class from '../../../../../../java/lang/Class';
import Runnable from '../../../../../../java/lang/Runnable';
import WXComponent from '../../../../../../com/taobao/weex/ui/component/WXComponent';
export default class ScrollStartEndHelper implements Runnable {
    public static class: Class<ScrollStartEndHelper>;
    public constructor(param0: WXComponent<any>);
    public run(): void;
    public onScrollStateChanged(param0: number): void;
    public onScrolled(param0: number, param1: number): void;
    public static isScrollEvent(param0: string): boolean;
}
