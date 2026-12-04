import Locale from '../../../java/util/Locale';
import CaptioningChangeListener from '../../../android/view/accessibility/CaptioningManager/CaptioningChangeListener';
import Class from '../../../java/lang/Class';
import CaptionStyle from '../../../android/view/accessibility/CaptioningManager/CaptionStyle';
export default class CaptioningManager {
    public static class: Class<CaptioningManager>;
    static CaptioningChangeListener: typeof CaptioningChangeListener;
    static CaptionStyle: typeof CaptionStyle;
    public constructor();
    public getFontScale(): number;
    public removeCaptioningChangeListener(param0: CaptioningChangeListener): void;
    public isEnabled(): boolean;
    public addCaptioningChangeListener(param0: CaptioningChangeListener): void;
    public getUserStyle(): CaptionStyle;
    public getLocale(): Locale;
}
