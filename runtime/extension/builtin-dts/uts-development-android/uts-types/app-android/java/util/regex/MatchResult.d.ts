import Class from '../../../java/lang/Class';
export default interface MatchResult {
    start(param0: number): number;
    end(param0: number): number;
    end(): number;
    group(): string;
    group(param0: number): string;
    start(): number;
    groupCount(): number;
}
