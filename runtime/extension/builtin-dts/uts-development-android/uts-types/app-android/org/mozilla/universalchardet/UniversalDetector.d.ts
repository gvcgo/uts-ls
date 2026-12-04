import CharsetProber from '../../../org/mozilla/universalchardet/prober/CharsetProber';
import { InputState } from '../../../org/mozilla/universalchardet/UniversalDetector/InputState';
import File from '../../../java/io/File';
import CharsetListener from '../../../org/mozilla/universalchardet/CharsetListener';
import Class from '../../../java/lang/Class';
export default class UniversalDetector {
    public static class: Class<UniversalDetector>;
    public static MINIMUM_THRESHOLD: number;
    public static SHORTCUT_THRESHOLD: number;
    static InputState: typeof InputState;
    public constructor(param0: CharsetListener);
    public constructor();
    public isDone(): boolean;
    public getListener(): CharsetListener;
    public handleData(param0: number[]): void;
    public dataEnd(): void;
    public handleData(param0: number[], param1: number, param2: number): void;
    public setListener(param0: CharsetListener): void;
    public getDetectedCharset(): string;
    public reset(): void;
    public static detectCharset(param0: File): string;
}
