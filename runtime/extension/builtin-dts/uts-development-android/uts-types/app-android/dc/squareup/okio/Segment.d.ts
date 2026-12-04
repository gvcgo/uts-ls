import Class from '../../../java/lang/Class';
export default class Segment {
    public static class: Class<Segment>;
    public owner: boolean;
    public prev: Segment;
    public limit: number;
    public next: Segment;
    public data: number[];
    public pos: number;
    public shared: boolean;
    public static SIZE: number;
    public static SHARE_MINIMUM: number;
    public constructor();
    public constructor(param0: number[], param1: number, param2: number, param3: boolean, param4: boolean);
    public push(param0: Segment): Segment;
    public sharedCopy(): Segment;
    public split(param0: number): Segment;
    public pop(): Segment;
    public writeTo(param0: Segment, param1: number): void;
    public unsharedCopy(): Segment;
    public compact(): void;
}
