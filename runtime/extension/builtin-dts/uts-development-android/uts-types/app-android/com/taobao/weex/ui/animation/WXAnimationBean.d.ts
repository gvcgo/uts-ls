import Style from '../../../../../com/taobao/weex/ui/animation/WXAnimationBean/Style';
import Class from '../../../../../java/lang/Class';
export default class WXAnimationBean {
    public static class: Class<WXAnimationBean>;
    public styles: Style;
    public delay: number;
    public needLayout: boolean;
    public timingFunction: string;
    public duration: number;
    public static EASE_OUT: string;
    public static EASE_IN_OUT: string;
    public static CUBIC_BEZIER: string;
    public static EASE_IN: string;
    public static NUM_CUBIC_PARAM: number;
    public static LINEAR: string;
    static Style: typeof Style;
    public constructor();
}
