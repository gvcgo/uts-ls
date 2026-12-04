import NetworkSliceInfo from '../../../../android/telephony/data/NetworkSliceInfo';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setSliceServiceType(param0: number): Builder;
    public setMappedHplmnSliceServiceType(param0: number): Builder;
    public setStatus(param0: number): Builder;
    public build(): NetworkSliceInfo;
    public setMappedHplmnSliceDifferentiator(param0: number): Builder;
    public setSliceDifferentiator(param0: number): Builder;
}
