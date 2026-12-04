import Class from '../../../../java/lang/Class';
export default class Settings {
    public static class: Class<Settings>;
    public diffusion: number;
    public decayHFRatio: number;
    public reflectionsLevel: number;
    public reverbDelay: number;
    public roomHFLevel: number;
    public roomLevel: number;
    public density: number;
    public reverbLevel: number;
    public reflectionsDelay: number;
    public decayTime: number;
    public constructor();
    public constructor(param0: string);
    public toString(): string;
}
