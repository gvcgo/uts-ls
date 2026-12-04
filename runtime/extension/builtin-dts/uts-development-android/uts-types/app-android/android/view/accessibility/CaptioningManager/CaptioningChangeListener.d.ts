import Locale from '../../../../java/util/Locale';
import Class from '../../../../java/lang/Class';
import CaptionStyle from '../../../../android/view/accessibility/CaptioningManager/CaptionStyle';
export default class CaptioningChangeListener {
    public static class: Class<CaptioningChangeListener>;
    public constructor();
    public onEnabledChanged(param0: boolean): void;
    public onFontScaleChanged(param0: number): void;
    public onLocaleChanged(param0: Locale): void;
    public onUserStyleChanged(param0: CaptionStyle): void;
}
