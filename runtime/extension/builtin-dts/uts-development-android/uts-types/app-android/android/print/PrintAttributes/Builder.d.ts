import Resolution from '../../../android/print/PrintAttributes/Resolution';
import MediaSize from '../../../android/print/PrintAttributes/MediaSize';
import Class from '../../../java/lang/Class';
import PrintAttributes from '../../../android/print/PrintAttributes';
import Margins from '../../../android/print/PrintAttributes/Margins';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setColorMode(param0: number): Builder;
    public setDuplexMode(param0: number): Builder;
    public setResolution(param0: Resolution): Builder;
    public setMediaSize(param0: MediaSize): Builder;
    public setMinMargins(param0: Margins): Builder;
    public build(): PrintAttributes;
}
