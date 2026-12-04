import Class from '../../java/lang/Class';
export default class SubtitleData {
    public static class: Class<SubtitleData>;
    public constructor(param0: number, param1: number, param2: number, param3: number[]);
    public getData(): number[];
    public getTrackIndex(): number;
    public getStartTimeUs(): number;
    public getDurationUs(): number;
}
