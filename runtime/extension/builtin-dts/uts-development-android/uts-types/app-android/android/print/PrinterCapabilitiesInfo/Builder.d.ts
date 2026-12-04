import Resolution from '../../../android/print/PrintAttributes/Resolution';
import PrinterCapabilitiesInfo from '../../../android/print/PrinterCapabilitiesInfo';
import MediaSize from '../../../android/print/PrintAttributes/MediaSize';
import PrinterId from '../../../android/print/PrinterId';
import Class from '../../../java/lang/Class';
import Margins from '../../../android/print/PrintAttributes/Margins';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: PrinterId);
    public setColorModes(param0: number, param1: number): Builder;
    public setMinMargins(param0: Margins): Builder;
    public build(): PrinterCapabilitiesInfo;
    public addResolution(param0: Resolution, param1: boolean): Builder;
    public addMediaSize(param0: MediaSize, param1: boolean): Builder;
    public setDuplexModes(param0: number, param1: number): Builder;
}
