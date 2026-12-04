import Class from '../../java/lang/Class';
export default class AudioDescriptor {
    public static class: Class<AudioDescriptor>;
    public static STANDARD_NONE: number;
    public static STANDARD_EDID: number;
    public constructor();
    public getEncapsulationType(): number;
    public getStandard(): number;
    public getDescriptor(): number[];
}
