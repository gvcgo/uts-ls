import ScanSettings from '../../../../android/bluetooth/le/ScanSettings';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setScanMode(param0: number): Builder;
    public setNumOfMatches(param0: number): Builder;
    public setMatchMode(param0: number): Builder;
    public setLegacy(param0: boolean): Builder;
    public setPhy(param0: number): Builder;
    public build(): ScanSettings;
    public setCallbackType(param0: number): Builder;
    public setReportDelay(param0: number): Builder;
}
